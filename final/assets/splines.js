//helpers for evaluating splines:

function eval_cubic(ax, bx, cx, dx, ay, by, cy, dy, az, bz, cz, dz, t) {
  return {
    x: ax * t ** 3 + bx * t ** 2 + cx * t + dx,
    y: ay * t ** 3 + by * t ** 2 + cy * t + dy,
    z: az * t ** 3 + bz * t ** 2 + cz * t + dz,
  };
}

function eval_bezier(ax, bx, cx, dx, ay, by, cy, dy, az, bz, cz, dz, t) {
  return {
    x:
      ax * ((1 - t) * (1 - t) * (1 - t)) +
      bx * (3 * (1 - t) * (1 - t) * t) +
      cx * (3 * (1 - t) * t * t) +
      dx * (t * t * t),
    y:
      ay * ((1 - t) * (1 - t) * (1 - t)) +
      by * (3 * (1 - t) * (1 - t) * t) +
      cy * (3 * (1 - t) * t * t) +
      dy * (t * t * t),
    z:
      az * ((1 - t) * (1 - t) * (1 - t)) +
      bz * (3 * (1 - t) * (1 - t) * t) +
      cz * (3 * (1 - t) * t * t) +
      dz * (t * t * t),
  };
}
