Both independent 12-pair A/A/B/C hosted campaigns are retained, plus
local fixed-CPU controls, exact raw table-reversal experiment and
standalone destination projection sample. Source revisions and runs:
- inline candidate calibration ccafabb8270091571b433371a73bd0a8a3ff0bc5,
  [run 52376488132](https://github.com/forceply/gigachess/actions/runs/52376488132)
- isolated helper calibration 26bf670cee60492196b063a7bc244ec955afcf85,
  [run 52377067097](https://github.com/forceply/gigachess/actions/runs/52377067097)

Severe old-native fresh destination losses do not reproduce under
proper isolated warmup; identical A/A controls show large JIT/process
variation in previously suspect adapter default/rbit/mixed-origin cells.
However adapter size experiment produces a persistent cross-platform rbit
tradeoff: inline ARM .763x, separated helper x64 Node24 .763x despite
stable A/A; table reversal only 1.015x local and extra eager table cost.
Reject adapter size/reversal changes and restore exact released SquareSet
module. Retain the standalone native destination output helpers, verified
against published packed generation. No claim of improvement in unchanged
old API or of adapter size release improvement.
