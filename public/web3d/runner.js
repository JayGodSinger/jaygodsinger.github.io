(() => {
  const id = new URLSearchParams(location.search).get('id') || '';
  const canvas = document.getElementById('renderCanvas');
  const send = (type, text = '', level = 'log') => {
    parent.postMessage({ source: 'babylon-playground', id, type, text, level }, '*');
  };

  const showBootError = (text) => {
    const el = document.getElementById('boot-error');
    el.style.display = 'flex';
    el.textContent = text;
  };

  if (typeof BABYLON === 'undefined') {
    showBootError('Babylon.js CDN 加载失败，请检查网络后点击「运行」重试。');
    send('error', 'Babylon.js CDN 加载失败');
    return;
  }

  const format = (args) =>
    args
      .map((a) => {
        if (typeof a === 'string') return a;
        try {
          return JSON.stringify(a);
        } catch {
          return String(a);
        }
      })
      .join(' ');

  for (const level of ['log', 'info', 'warn', 'error']) {
    const original = console[level];
    console[level] = (...args) => {
      send('log', format(args), level);
      original.apply(console, args);
    };
  }

  window.addEventListener('error', (e) => {
    send('error', `${e.message}${e.lineno ? ` (line ${e.lineno})` : ''}`);
  });
  window.addEventListener('unhandledrejection', (e) => {
    send('error', `Unhandled promise rejection: ${format([e.reason])}`);
  });

  let engine = null;
  let scene = null;
  let resizeHandler = null;
  let inspectorVisible = false;
  let fpsTimer = null;

  const showInspector = () => {
    if (!scene || !scene.debugLayer) return;
    try {
      scene.debugLayer.show({
        embedMode: true,
        overlay: false,
        showExplorer: true,
        showInspector: true,
        handleResize: true,
        enableClose: false,
        enablePopup: false,
      });
    } catch (err) {
      send('error', `Inspector 启动失败：${err && err.message ? err.message : String(err)}`);
    }
  };

  const hideInspector = () => {
    if (scene && scene.debugLayer && scene.debugLayer.isVisible()) {
      scene.debugLayer.hide();
    }
  };

  const dispose = () => {
    if (fpsTimer) {
      clearInterval(fpsTimer);
      fpsTimer = null;
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler);
      resizeHandler = null;
    }
    hideInspector();
    if (scene) {
      try {
        scene.dispose();
      } catch {}
      scene = null;
    }
    if (engine) {
      try {
        engine.dispose();
      } catch {}
      engine = null;
    }
  };
  window.addEventListener('beforeunload', dispose);

  const run = (code) => {
    dispose();
    engine = new BABYLON.Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true }, true);

    const factory = new Function(
      'BABYLON',
      'engine',
      'canvas',
      `"use strict";\n${code}\n;return (typeof createScene === "function" ? createScene(engine, canvas) : (typeof scene !== "undefined" ? scene : null));`
    );

    scene = factory(BABYLON, engine, canvas);
    if (!scene || typeof scene.render !== 'function') {
      throw new Error('请定义 createScene() 并返回 BABYLON.Scene，或创建名为 scene 的 Scene 实例');
    }

    engine.runRenderLoop(() => scene && scene.render());
    resizeHandler = () => engine && engine.resize();
    window.addEventListener('resize', resizeHandler);
    fpsTimer = setInterval(() => send('fps', `${Math.round(engine.getFps())} fps`), 500);
    if (inspectorVisible) showInspector();
    send('status', 'running');
  };

  window.addEventListener('message', (event) => {
    if (event.source !== parent) return;
    const data = event.data || {};
    if (data.source !== 'babylon-playground-host' || data.id !== id) return;
    if (data.type === 'run') {
      try {
        run(String(data.code || ''));
      } catch (err) {
        send('error', err && err.stack ? err.stack : String(err));
        send('status', 'error');
      }
    } else if (data.type === 'inspector') {
      inspectorVisible = !!data.enabled;
      if (inspectorVisible) showInspector();
      else hideInspector();
    }
  });

  send('ready');
})();
