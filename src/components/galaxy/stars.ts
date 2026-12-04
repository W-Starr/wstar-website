// Each vertex is x, y, z, size, red, green, blue, opacity.
export function makeGalaxy(): Float32Array {
  let seed = 7821;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed + 1) / 4294967297;
  };
  const normal = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
  const vertices: number[] = [];
  for (let i = 0; i < 15360; i++) {
    const mist = i < 1600;
    const core = rand() < .19;
    const radius = core ? Math.abs(normal()) * .21 : .045 + Math.pow(rand(), .82) * 1.07;
    const arm = Math.floor(rand() * 3);
    const angle = core ? rand() * Math.PI * 2 :
      arm * Math.PI * 2 / 3 + 4.6 * Math.log(1 + radius * 3.2) + normal() * (.12 + radius * .14);
    const spread = core ? .10 : .028 + .03 * radius;
    const x = radius * Math.cos(angle) + normal() * spread;
    const y = normal() * (.022 + (core ? .095 : .038 * (1 - radius)));
    const z = radius * Math.sin(angle) + normal() * spread;
    const bright = rand();
    const whites = core || bright > .86;
    // White and cyan stars sit above the blue spiral arms.
    const rgb = whites ? [.76, .91, 1] : bright > .45 ? [.15, .65, .87] : [.10, .42, .65];
    const size = mist ? 12 + rand() * 41 : .85 + Math.pow(rand(), 5) * 4.4;
    const opacity = mist ? .018 + rand() * .035 : .2 + rand() * .69;
    vertices.push(x, y, z, size, ...rgb, opacity);
  }
  return new Float32Array(vertices);
}
