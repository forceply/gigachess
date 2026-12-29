# v3 exact residual independent calibration — provisional six jobs

[52422632110](https://github.com/forceply/gigachess/actions/runs/52422632110)
evidence-only 77b3ddd0ae51aa75cc8d2aa24658e672f09cc9d7 exact same
v3 source tree e42845150c1a88b21f24ab16c85e5ca9c24db08b.
Four Node and two browser jobs completed, all green. Mac job162162111839
canceled before any steps; failed-only retry initiated once. No Mac
claim for this repeat. All timed output hashes and useful outputs match.

## Resolved or not reproducible in current repeated context

- Win x64 mixed latest Chessops default initial .865 [.853,.877] vs
  v2. Identical raw seed .997 [.980,1.015], second seed .927
  [.851,1.009] inconclusive, lone .986, normalized .992. No repeat
  material confirmed. Default+dest same raw1.001, second1.025,
  lone1.014, normalized1.042 (all near equality with uncertainty).
- Node22 native default+play initial .929, now 1.021 [1.006,1.036]
  and1.012 [.996,1.028]; default+dest1.059/.944 latter inconclusive.
  Pure default one seed .949 [.917,.983] with broad nulls and cross
  estimates, no repeat. Node24 direct default+dest .984 /1.013,
  default+play1.004/1.001. No persistent loss of old complete output.
- Linux ARM raw facade default+dest one seed .938 [.928,.948],
  other1.015 [.993,1.038], lone1.001. Normalized .871 [.844,.898]
  but baseline null 1.296 [1.227,1.370], cross .989/.766.
  ARM normalized default .834 [.832,.836] with baseline null
 1.413 [1.408,1.418], cross .998/.697, raw1.003/.997 and lone.989.
  Both raw mixed contexts retained; pronounced duplicate skew is not
  evidence to admit a 17% actual slowdown.
- Windows native clone+play one seed .931 [.901,.962], baseline
  null .928, candidate null1.075, cross .865/1.003; other seed not
  material. Native default+dest one seed .923 [.867,.981], other1.019.
  Origin-specific direct SAN .947/.939 repeats, but new safe public
  scratch/reentrant contract vs old caller-preallocated scratch;
  original API unchanged, no silent labelling as old API regression.
- Both calibrated browsers resolve previous published shared-bundle
  destination count adverse: Chromium v3/v2 .990 [.967,1.013],
  v3/published .991 [.972,1.010]; WebKit .986 [.960,1.013]/
  1.011 [.975,1.048]. All complete destination lanes no material
  confirmed loss. Contexts independent, same count and fully normalized
  complete output for other lanes (not compared as same timing contract
  to historical normalization outside timing).
- Mac prior mixed rbit .931, isolated reverse .996 and locked
  mixed1.007 in complete exact v3. This new Mac repeat not executed;
  pending retry. Do not claim resolved on this new run.
- Cold reverse entry point material small absolute increase remains
  separately investigated. No publication or v4 admission merely
  because these six jobs passed.

## Decision
Four repeated Node and two browser completed controls do not establish
new stable material old API warm regression; preserve all raw adverse
cells. v3 warm provisional source only, no final release. Safe checked
SAN batch remains separate provisional; both geometry variants rejected
on repeated ARM Chess.js replay regression. Mac residual and cold
mitigation disposition pending.
