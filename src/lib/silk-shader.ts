export const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

// Ikat: each warp thread is dyed before weaving, so the pattern edge slips a
// little from thread to thread. That slip is the per-thread noise on q.y.
export const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform float time; uniform vec3 touch; uniform float cover; uniform vec2 life;

const vec3 TEAL = vec3(.106,.580,.667);
const vec3 DEEP = vec3(.055,.345,.404);
const vec3 INK = vec3(.071,.094,.173);
const vec3 PAPER = vec3(.965,.957,.918);
const vec3 SAFFRON = vec3(.965,.690,.180);
const vec3 MADDER = vec3(.780,.196,.208);

float hash(float n){ return fract(sin(n * 91.345) * 47453.545); }

float folds(vec2 u){
  float t = time * 1.1;
  float h = sin(u.x * 7. + sin(u.y * 2.1 + t) * 1.7 + t) * .5;
  h += sin(u.x * 13. - u.y * 3. - t * 1.3) * .22;
  h += sin(u.y * 5. + u.x * 2. + t * .8) * .28;
  float d = distance(u, touch.xy);
  h += touch.z * 1.1 * exp(-d * d * 26.) * cos(d * 24. - time * 5.);
  h *= 1. + life.y * .9;
  return h;
}

vec3 ikat(vec2 q){
  float thread = floor(q.x * 46.);
  q.y += (hash(thread) - .5) * .13 + (hash(floor(thread / 5.)) - .5) * .09;
  float column = floor(q.x);
  float odd = mod(column, 2.);
  q.y += odd * .5;
  vec2 c = vec2(fract(q.x) - .5, fract(q.y) - .5);
  float s = cos(c.y * 3.1416) * .47 - abs(c.x);
  vec3 ground = mix(TEAL, DEEP, odd);
  vec3 col = ground;
  col = mix(col, PAPER, step(.03, s));
  col = mix(col, INK, step(.08, s));
  col = mix(col, mix(MADDER, SAFFRON, odd), step(.15, s));
  col = mix(col, PAPER, step(.28, s));
  col = mix(col, mix(INK, MADDER, odd), step(.35, s));
  float bud = .13 - abs(abs(c.x) - .5) - abs(abs(c.y) - .5) * .5;
  col = mix(col, mix(SAFFRON, PAPER, odd), step(0., bud));
  return col * (.95 + .05 * sin(q.x * 290.));
}

void main(){
  vec2 uv = gl_FragCoord.xy / size.y;
  float aspect = size.x / size.y;
  vec2 u = uv;
  float alpha = 1., edge = 1., across;

  if (cover < .5) {
    // A ribbon: down the right side on wide screens, across the foot on phones.
    float along = aspect > 1. ? uv.y : uv.x / aspect;
    float pos = aspect > 1. ? uv.x : uv.y;
    float sway = (sin(along * 4.2 + time * .9) * .5 + sin(along * 2.1 - time * .6 + 1.) * .5) * (1. + life.y * .7);
    float mid = aspect > 1. ? aspect * (.5 + .46 * along) + sway * .11 + .06 : .2 + (along - .5) * .12 + sway * .05;
    float half_ = (aspect > 1. ? .3 : .15) * (1. + .05 * sin(along * 3.1 - time * .8));
    across = (pos - mid) / half_;
    float px = 1.5 / (half_ * size.y);
    alpha = 1. - smoothstep(1. - px, 1. + px, abs(across));
    alpha *= smoothstep(0., .02, along - 1.12 + life.x * 1.2 + .05 * sin(across * 4. + time * 3.));
    edge = 1. - .5 * pow(abs(across), 5.);
    u = vec2(across * .42 + .5, along * (aspect > 1. ? 1. : .62));
    if (alpha < .002) {
      // Soft shadow under the cloth.
      float sh = life.x * life.x * .22 * smoothstep(1.3, .96, abs(across - .06));
      gl_FragColor = vec4(INK * sh, sh);
      return;
    }
  }

  float e = .004;
  vec2 f = cover < .5 && aspect > 1. ? vec2(uv.x * .8, uv.y) : uv;
  float h = folds(f);
  vec2 g = vec2(folds(f + vec2(e, 0.)) - h, folds(f + vec2(0., e)) - h) / e;
  u.y += time * .05;
  vec3 col = ikat(u * vec2(cover < .5 ? 5. : 4., cover < .5 ? 3.4 : 2.6) + g * .016);
  vec3 n = normalize(vec3(-g * .16, 1.));
  float light = dot(n, normalize(vec3(-.5, .5, .75)));
  float sheen = pow(max(dot(n, normalize(vec3(-.25, .35, .9))), 0.), 26.);
  col *= (.42 + .78 * light) * edge;
  col += sheen * .2 * vec3(1., .97, .9);
  gl_FragColor = vec4(col * alpha, alpha);
}`
