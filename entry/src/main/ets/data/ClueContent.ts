import { ClueDefinition, DeductionDefinition } from '../model/StoryModel';

export const CLUES: ClueDefinition[] = [
  {
    id: 'signal', title: '广播频谱', source: '废弃广播站',
    description: '另一个我的歌声留下了固定的频率间隔。', accent: '#7BE1D1'
  },
  {
    id: 'blueprint', title: '实验图纸', source: '祖安旧工坊',
    description: '两份实验记录的坐标标注恰好互为镜像。', accent: '#E6C278'
  },
  {
    id: 'powder_note', title: 'Powder 的笔记', source: '另一条时间线的修理铺',
    description: '她记录了那台从未失控的机器怎样保持平衡。', accent: '#E8B9E7'
  },
  {
    id: 'calibrator', title: '艾克校准器', source: '另一条时间线的修理铺',
    description: '仪器能测出两座祖安重叠的时间差。', accent: '#A9B9EF'
  }
];

export const DEDUCTIONS: DeductionDefinition[] = [
  {
    id: 'coordinate', title: '裂缝坐标',
    description: '频谱中的间隔正是图纸上缺失的坐标，可找到信号塔的隐藏实验室。',
    clueIds: ['signal', 'blueprint'], requiredTimeline: 'main'
  },
  {
    id: 'stabilization', title: '双世界稳定方案',
    description: '笔记给出稳定结构，校准器给出时间差，两者能让两条时间线共同修复裂缝。',
    clueIds: ['powder_note', 'calibrator'], requiredTimeline: 'alternate'
  }
];
