/* Resolution-independent drawings for the portfolio. Coordinates are in design units. */
export function mountIllustrations(root) {
  const ink = "#353d34";
  function drawing(ctx) {
    function path(points, fill, stroke = ink, width = 1) {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (fill) {
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.lineWidth = width;
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }
    }
    function rect(x, y, w, h, fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    }
    function dot(x, y, r, fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    function label(value, x, y, color = ink, size = 12) {
      ctx.fillStyle = color;
      ctx.font = "500 " + size + 'px "SFMono-Regular", Consolas, monospace';
      ctx.fillText(value, x, y);
    }
    function grid(x, y, w, h, step, color, dots = false) {
      if (dots) {
        for (let a = x; a <= x + w; a += step)
          for (let b = y; b <= y + h; b += step) dot(a, b, 0.72, color);
      } else {
        for (let a = x; a <= x + w; a += step)
          path(
            [
              [a, y],
              [a, y + h],
            ],
            null,
            color,
            0.65,
          );
        for (let b = y; b <= y + h; b += step)
          path(
            [
              [x, b],
              [x + w, b],
            ],
            null,
            color,
            0.65,
          );
      }
    }
    return { path, rect, dot, label, grid };
  }
  function server(ctx) {
    const { path, rect, dot, label, grid } = drawing(ctx);
    grid(14, 9, 592, 335, 12, "#c4c9bb", true);
    for (const [x, y] of [
      [14, 9],
      [602, 9],
      [14, 345],
      [602, 345],
    ]) {
      path(
        [
          [x - 4, y],
          [x + 4, y],
        ],
        null,
        "#9fa797",
      );
      path(
        [
          [x, y - 4],
          [x, y + 4],
        ],
        null,
        "#9fa797",
      );
    }
    // Each surface uses the same axonometric basis so details follow its plane.
    const origin = [107, 111],
      face = [217, 54],
      depth = [113, -62];
    const at = (u, v, z = 0) => [
      origin[0] + face[0] * u + depth[0] * v,
      origin[1] + face[1] * u + depth[1] * v + z,
    ];
    function panel(corners, fill, w = 1.25, stroke = ink) {
      path(corners, fill, stroke, w);
    }
    function top(u, v, w, h, z, fill, stroke = ink, lw = 1) {
      panel(
        [at(u, v, z), at(u + w, v, z), at(u + w, v + h, z), at(u, v + h, z)],
        fill,
        lw,
        stroke,
      );
    }
    function front(u, z, w, h, fill, stroke = ink) {
      panel(
        [at(u, 0, z), at(u + w, 0, z), at(u + w, 0, z + h), at(u, 0, z + h)],
        fill,
        0.8,
        stroke,
      );
    }
    function side(v, z, w, h, fill, stroke = ink) {
      panel(
        [at(1, v, z), at(1, v + w, z), at(1, v + w, z + h), at(1, v, z + h)],
        fill,
        0.7,
        stroke,
      );
    }
    ctx.setLineDash([3, 5]);
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ])
      path([at(u, v, 0), at(u, v, 177)], null, "#97a38b", 0.9);
    ctx.setLineDash([]);
    top(-0.035, -0.06, 1.07, 1.12, 175, "#e0e6d764", "#9ba98e", 0.9);
    [128, 64, 0].forEach((z, i) => {
      const h = 28;
      panel(
        [at(0, 0, z), at(1, 0, z), at(1, 0, z + h), at(0, 0, z + h)],
        ["#d3d9c9", "#c7ceb9", "#dbdfd3"][i],
      );
      panel(
        [at(1, 0, z), at(1, 1, z), at(1, 1, z + h), at(1, 0, z + h)],
        "#aab49d",
      );
      top(0, 0, 1, 1, z, "#e8ecdf", ink, 1.5);
      top(0.026, 0.045, 0.948, 0.91, z, "#e2e8d8", "#7f8974", 0.7);
      // Recessed access panel and inset top vents.
      top(0.105, 0.18, 0.56, 0.64, z, "#d8dfcd", "#77826e");
      for (let k = 0; k < 10; k++)
        top(0.14 + k * 0.045, 0.32, 0.014, 0.37, z, "#89977c", "#64715c", 0.55);
      top(0.739, 0.18, 0.163, 0.64, z, "#c9d5bd", "#849178");
      top(
        0.758,
        0.3,
        0.123,
        0.36,
        z,
        i === 2 ? "#bbea83" : "#dce2d3",
        "#79876c",
        0.65,
      );
      for (const [u, v] of [
        [0.042, 0.07],
        [0.95, 0.07],
        [0.042, 0.91],
        [0.95, 0.91],
      ]) {
        const [x, y] = at(u, v, z);
        dot(x, y, 1.35, "#66735c");
      }
      // Faceplate seams, removable drive bays, ventilation slots, status lights.
      path(
        [at(0, 0, z + 24), at(1, 0, z + 24), at(1, 1, z + 24)],
        null,
        "#63705c",
        0.75,
      );
      front(0.035, z + 6, 0.115, 12, "#394335");
      [0, 1, 2].forEach((k) => {
        let [x, y] = at(0.056 + 0.032 * k, 0, z + 12);
        dot(x, y, 1.7, k === 1 ? "#93aa83" : "#c4f27c");
      });
      for (let k = 0; k < 2; k++) {
        const u = 0.207 + k * 0.241;
        front(u, z + 5, 0.213, 14, "#b5c0a9");
        front(u + 0.016, z + 8, 0.08, 5, "#6e7c64");
        const [x, y] = at(u + 0.175, 0, z + 12);
        dot(x, y, 1.5, "#d7f6a9");
      }
      for (let k = 0; k < 9; k++)
        front(0.743 + 0.022 * k, z + 6, 0.008, 11, "#5b6852", null);
      for (let k = 0; k < 15; k++)
        side(0.1 + 0.051 * k, z + 5, 0.018, 13, "#79866f", null);
      for (const u of [0.018, 0.98]) {
        let [x, y] = at(u, 0, z + 20);
        dot(x, y, 1, "#748169");
      }
    });
    const labels = [
      { p: at(1, 0.85, 7), x: 471, y: 73, t: "APPLICATION" },
      { p: at(1, 0.82, 78), x: 483, y: 176, t: "STREAM" },
      { p: at(1, 0.83, 140), x: 474, y: 262, t: "STORAGE" },
    ];
    labels.forEach(({ p: [x, y], x: lx, y: ly, t }) => {
      path(
        [
          [x, y],
          [x + 15, y],
          [lx - 10, ly],
          [lx - 2, ly],
        ],
        null,
        "#77836c",
        0.85,
      );
      dot(x, y, 2.5, "#698447");
      rect(lx, ly - 2, 4, 4, "#7ba34f");
      label(t, lx + 10, ly + 4, "#59664f", 12);
    });
  }
  function ecg(ctx) {
    const { grid, path, label, dot } = drawing(ctx);
    grid(-3, -3, 414, 203, 11, "#3b483e");
    grid(-3, -3, 414, 203, 55, "#53604f");
    label("ECG / STREAM", 17, 23, "#bbd3b1", 10);
    label("LEAD I", 338, 176, "#a5bd9c", 10);
    function wave(offset, scale, base, col, w) {
      const pattern = [
        [0, 0],
        [7, 0],
        [11, -1],
        [15, -4],
        [19, -4],
        [23, 0],
        [30, 0],
        [33, 4],
        [36, -6],
        [40, -48],
        [44, 20],
        [48, -3],
        [53, 0],
        [61, 0],
        [65, -4],
        [70, -7],
        [75, -5],
        [80, 0],
        [92, 0],
      ];
      const points = [];
      for (let k = -1; k < 6; k++)
        for (const [x, y] of pattern)
          points.push([offset + k * 92 + x, base + y * scale]);
      path(points, null, col, w);
    }
    wave(-8, 1.05, 99, "#baf385", 2.3);
    wave(13, 0.34, 145, "#779b6d", 1);
    dot(303, 99, 3, "#c6ff8d");
  }
  function step(ctx) {
    const { grid, path, label, dot } = drawing(ctx);
    grid(-2, -2, 410, 200, 12, "#b8bad1", true);
    label("DATA / QUERY", 17, 23, "#595b7c", 10);
    const line = "#4b4a6a";
    function ellipse(x, y, rx, ry, fill) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    path(
      [
        [52, 141],
        [114, 158],
        [156, 139],
      ],
      null,
      "#8e90a9",
      1,
    );
    dot(52, 141, 3, "#7a7b94");
    path(
      [
        [234, 102],
        [285, 80],
        [350, 98],
      ],
      null,
      "#8e90a9",
      1,
    );
    dot(350, 98, 3, "#7a7b94");
    for (const [y, tone] of [
      [113, "#a8a9cf"],
      [91, "#bbbcdf"],
      [69, "#cccdeb"],
    ]) {
      const x = 193,
        rx = 69,
        ry = 22,
        h = 18;
      ctx.beginPath();
      ctx.moveTo(x - rx, y);
      ctx.ellipse(x, y + h, rx, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x + rx, y);
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = tone;
      ctx.fill();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = line;
      ctx.stroke();
      ellipse(x, y, rx, ry, "#e1e2f7");
      for (let i = 0; i < 3; i++)
        dot(x + 34 + i * 7, y + h + 12 - i * 1.7, 1.5, "#565578");
    }
    // Fine concentric traces on the top platter.
    ctx.beginPath();
    ctx.ellipse(193, 69, 48, 12, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#a4a4c4";
    ctx.lineWidth = 1;
    ctx.stroke();
    path(
      [
        [260, 116],
        [281, 126],
        [315, 112],
      ],
      null,
      line,
      1,
    );
    label("300 ms", 314, 112, line, 11);
  }
  function issue(ctx) {
    const { grid, path, label } = drawing(ctx),
      line = "#6e5545";
    grid(-2, -2, 410, 200, 12, "#c9b7a4", true);
    label("TEXT / SUMMARY", 17, 23, line, 10);
    function sheet(x, y, tone, accent = false) {
      const p = (u, v) => [x + u * 0.98 + v * 0.55, y + u * 0.22 - v * 0.58];
      const quad = (u, v, w, h, fill, stroke = line, lw = 1) =>
        path(
          [p(u, v), p(u + w, v), p(u + w, v + h), p(u, v + h)],
          fill,
          stroke,
          lw,
        );
      quad(0, 0, 108, 122, tone, line, 1.45);
      if (accent) {
        quad(10, 90, 67, 13, "#bd7c50");
        quad(10, 57, 28, 20, "#e9be9b", "#a87f62");
        [0, 1, 2].forEach((i) =>
          path(
            [p(44, 74 - i * 8), p(94 - i * 3, 74 - i * 8)],
            null,
            "#8c715c",
            1.2,
          ),
        );
      } else quad(10, 92, 68, 9, "#b0937e");
      [0, 1, 2, 3].forEach((i) =>
        path(
          [p(10, 45 - i * 9), p(92 - (i % 2) * 13, 45 - i * 9)],
          null,
          "#937761",
          1.2,
        ),
      );
    }
    sheet(85, 128, "#ddc2a9");
    sheet(101, 120, "#f0d6bd");
    sheet(121, 110, "#fcebd8", true);
  }
  function lucid(ctx) {
    const { grid, path, dot, label } = drawing(ctx);
    grid(0, 0, 405, 200, 12, "#adbdaf", true);
    label("CHAT / SESSION", 17, 23, "#425646", 10);
    path(
      [
        [172, 80],
        [285, 80],
        [285, 137],
        [268, 137],
        [268, 151],
        [247, 137],
        [172, 137],
      ],
      "#aec6b8",
      "#445b4a",
      1.5,
    );
    path(
      [
        [107, 52],
        [236, 52],
        [236, 111],
        [143, 111],
        [122, 129],
        [122, 111],
        [107, 111],
      ],
      "#f4f9eb",
      "#445b4a",
      1.5,
    );
    [145, 171, 197].forEach((x) => dot(x, 82, 4, "#566f5b"));
  }
  function samteo(ctx) {
    const { grid, path, rect, dot, label } = drawing(ctx);
    const line = "#4a6580",
      paper = "#eef5fb";
    grid(-3, -3, 414, 203, 12, "#a9bccd", true);
    label("SESSION / SHARED", 17, 23, line, 10);
    // Three app servers; the dashed one is being scaled out.
    [57, 95, 133].forEach((y, i) => {
      path(
        [
          [166, y],
          [214, y],
          [214, 95],
          [262, 95],
        ],
        null,
        line,
        1.2,
      );
      rect(82, y - 13, 84, 26, i === 2 ? "#dbe8f3" : paper);
      if (i === 2) ctx.setLineDash([4, 3]);
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.3;
      ctx.strokeRect(82, y - 13, 84, 26);
      ctx.setLineDash([]);
      dot(94, y, 2.6, i === 2 ? "#a9bccd" : "#5f8fb8");
      path(
        [
          [106, y],
          [152, y],
        ],
        null,
        "#9db4c8",
        1.6,
      );
    });
    // The shared session store.
    ctx.beginPath();
    ctx.moveTo(262, 72);
    ctx.lineTo(262, 118);
    ctx.ellipse(296, 118, 34, 11, 0, Math.PI, 0, true);
    ctx.lineTo(330, 72);
    ctx.closePath();
    ctx.fillStyle = "#a9c6df";
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = line;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(296, 72, 34, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.stroke();
    label("SESSION", 273, 105, line, 11);
  }
  function alpha(ctx) {
    const { grid, path, rect, label } = drawing(ctx);
    const line = "#6d5f2c",
      paper = "#fbf7e4";
    grid(-3, -3, 414, 203, 12, "#cfc592", true);
    label("STATS / EXPORT", 17, 23, line, 10);
    // Pivot statistics.
    [40, 62, 34, 76, 54].forEach((h, i) => {
      const x = 66 + i * 21;
      rect(x, 140 - h, 14, h, i === 3 ? "#b79a37" : "#ddcd86");
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x, 140 - h, 14, h);
    });
    path(
      [
        [57, 140],
        [177, 140],
      ],
      null,
      line,
      1.4,
    );
    path(
      [
        [190, 95],
        [216, 95],
      ],
      null,
      line,
      1.4,
    );
    path(
      [
        [211, 90],
        [217, 95],
        [211, 100],
      ],
      null,
      line,
      1.4,
    );
    // The exported sheet.
    rect(232, 52, 110, 88, paper);
    rect(232, 52, 110, 17.6, "#ddcd86");
    for (let i = 0; i <= 5; i++)
      path(
        [
          [232, 52 + i * 17.6],
          [342, 52 + i * 17.6],
        ],
        null,
        line,
        1,
      );
    for (let i = 0; i <= 3; i++)
      path(
        [
          [232 + (i * 110) / 3, 52],
          [232 + (i * 110) / 3, 140],
        ],
        null,
        line,
        1,
      );
    label("2.8 s", 304, 154, line, 11);
  }
  const renderers = { server, ecg, samteo, alpha, step, issue, lucid };
  function draw(canvas) {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const hero = canvas.dataset.art === "server";
    const w = hero ? 620 : 400,
      h = hero ? 356 : 190;
    const scale = hero
      ? Math.min(canvas.width / w, canvas.height / h)
      : Math.max(canvas.width / w, canvas.height / h);
    ctx.setTransform(
      scale,
      0,
      0,
      scale,
      (canvas.width - w * scale) / 2,
      (canvas.height - h * scale) / 2,
    );
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    renderers[canvas.dataset.art](ctx);
  }
  const observer = new ResizeObserver((entries) =>
    entries.forEach((entry) => draw(entry.target)),
  );
  root.querySelectorAll("canvas[data-art]").forEach((canvas) => {
    draw(canvas);
    observer.observe(canvas);
  });
  return () => observer.disconnect();
}
