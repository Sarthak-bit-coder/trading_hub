// Honest-validation helpers for the backtest lab: how much costs matter, and walk-forward testing.
// Pure functions over BacktestEngine.run; nothing here is stored or sent anywhere.
(function (root) {
  const COST_MULTIPLIERS = [0, 1, 2, 4];
  const usd = n => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const day = t => new Date(t).toISOString().slice(0, 10);

  // Re-runs the same rule on the same bars with fees and slippage scaled. Everything else is held fixed.
  function costSweep(run, bars, spec, multipliers = COST_MULTIPLIERS) {
    return multipliers.map(m => {
      const feeBps = spec.feeBps * m, slippageBps = spec.slippageBps * m, r = run({ bars, ...spec, feeBps, slippageBps });
      return { multiplier: m, feeBps, slippageBps, netPnl: r.netPnl, trades: r.trades.length };
    });
  }

  // One or two plain sentences about what the sweep shows.
  function costSummary(rows) {
    const at = m => rows.find(r => r.multiplier === m), base = at(1), free = at(0), heavy = rows.at(-1);
    if (!base || !free) return 'Costs could not be compared for this run.';
    const took = free.netPnl - base.netPnl;
    let s = `With no costs the rule would have ended ${free.netPnl >= 0 ? 'up' : 'down'} ${usd(free.netPnl)}. At your costs it ended ${base.netPnl >= 0 ? 'up' : 'down'} ${usd(base.netPnl)}, so costs took ${usd(took)}.`;
    const turned = rows.find(r => r.multiplier > 1 && r.netPnl < 0 && base.netPnl >= 0);
    if (turned) s += ` At ${turned.multiplier}× your costs the result turns negative.`;
    else if (heavy.multiplier > 1) s += ` At ${heavy.multiplier}× your costs it would be ${heavy.netPnl >= 0 ? 'up' : 'down'} ${usd(heavy.netPnl)}.`;
    return s;
  }

  const withParams = (def, params) => Object.assign(Object.create(def), { params });

  // Walk-forward: slide a window along the bars. In each window, pick the best parameters on the training bars,
  // then measure them on the test bars that follow. The test result is the equity gained over the test bars while
  // running the chosen parameters on train+test, so indicators have history to warm up from but the parameters
  // were chosen without seeing the test bars. Efficiency compares average gain per bar, test over train.
  function walkForward(run, bars, def, baseSpec, grid, { trainBars, testBars, step = testBars }) {
    if (!(trainBars > 0 && testBars > 0 && step > 0)) throw new Error('trainBars, testBars and step must be positive');
    if (bars.length < trainBars + testBars) throw new Error(`Need at least ${trainBars + testBars} bars for one walk-forward window; this data has ${bars.length}.`);
    if (!grid.length) throw new Error('The parameter grid is empty.');
    const windows = [];
    for (let start = 0; start + trainBars + testBars <= bars.length; start += step) {
      const train = bars.slice(start, start + trainBars), testEnd = start + trainBars + testBars;
      let best = null;
      for (const params of grid) {
        let net;
        try { net = run({ bars: train, ...baseSpec, strategy: withParams(def, params) }).netPnl; } catch { continue; } // too few bars to warm up
        if (!best || net > best.net) best = { params, net };
      }
      if (!best) throw new Error('No parameter set could run on a training window. Use a longer training window.');
      const joint = run({ bars: bars.slice(start, testEnd), ...baseSpec, strategy: withParams(def, best.params) }).equity;
      const testNet = joint[joint.length - 1].value - joint[trainBars - 1].value;
      windows.push({ index: windows.length, trainFrom: day(train[0].time), trainTo: day(train.at(-1).time), testFrom: day(bars[start + trainBars].time), testTo: day(bars[testEnd - 1].time), bestParams: best.params, trainNet: best.net, testNet });
    }
    const sum = k => windows.reduce((a, w) => a + w[k], 0), trainSum = sum('trainNet'), testSum = sum('testNet');
    return {
      windows, totalTestNet: testSum, positiveWindows: windows.filter(w => w.testNet > 0).length,
      efficiency: trainSum > 0 ? (testSum / (windows.length * testBars)) / (trainSum / (windows.length * trainBars)) : null,
    };
  }

  const api = { costSweep, costSummary, walkForward, COST_MULTIPLIERS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ValidationTools = api;
})(typeof window !== 'undefined' ? window : globalThis);
