import { StoryScene } from '../model/StoryModel';

// 架空支线。场景与文字为本项目原创，选择以金克丝的第一人称展开。
export const STORY_SCENES: StoryScene[] = [
  {
    id: 'arrival', chapter: '序章 · 第二个声音', title: '墙里的另一个我', location: '祖安 · 废弃广播站',
    narrative: '我把耳机拧到最大。杂音里有个女孩在唱歌，声音和小时候的我一模一样。她说自己叫 Powder。\n\n可我明明就在这里。桌上的蓝色晶体忽然亮起，墙上投出两座不同的祖安。一个满是警报，一个亮着温暖的窗灯。',
    accent: '#73DDE0',
    choices: [
      { id: 'arrival_archive', label: '拆开广播机查频率', hint: '获得广播频谱 · 线索 +2', nextId: 'archive', insightDelta: 2, trustDelta: 0, grantClue: 'signal' },
      { id: 'arrival_market', label: '先去救桥下的人', hint: '听听祖安的声音 · 羁绊 +2', nextId: 'market', insightDelta: 0, trustDelta: 2 }
    ]
  },
  {
    id: 'archive', chapter: '第一章 · 倒转的指针', title: '两份实验记录', location: '祖安 · 旧工坊',
    narrative: '我在工坊里找到一盒发潮的图纸。实验同一天发生了两次：一份记录写着爆炸，另一份却说所有人平安离开。\n\n这不是有人改了档案。纸张的磨损和笔迹都是真的。也许那面墙并没有骗我。',
    accent: '#E6C278',
    choices: [
      { id: 'archive_decode', label: '保存两份实验图纸', hint: '获得实验图纸 · 线索 +2', nextId: 'square', insightDelta: 2, trustDelta: 0, setFlag: 'route', grantClue: 'blueprint' },
      { id: 'archive_ask', label: '找老修理工核对笔迹', hint: '获得证人信任 · 羁绊 +1', nextId: 'square', insightDelta: 0, trustDelta: 1 }
    ]
  },
  {
    id: 'market', chapter: '第一章 · 倒转的指针', title: '桥下的选择', location: '祖安 · 下层集市',
    narrative: '两座世界重叠的一瞬间，集市的路牌变了颜色。孩子们以为又是我的恶作剧，直到墙面裂开，另一条街从缝里露出来。\n\n我可以追着异常跑，也可以先让他们离开。',
    accent: '#F09EA9',
    choices: [
      { id: 'market_help', label: '带孩子们撤到安全处', hint: '建立新的信任 · 羁绊 +2', nextId: 'square', insightDelta: 0, trustDelta: 2, setFlag: 'evacuated' },
      { id: 'market_follow', label: '追踪变色的路牌', hint: '找到裂缝轨迹 · 线索 +2', nextId: 'square', insightDelta: 2, trustDelta: 0 }
    ]
  },
  {
    id: 'square', chapter: '第二章 · 两座祖安', title: '分岔的时钟', location: '祖安 · 时钟广场',
    narrative: '广场上的钟同时指向两个方向。左边是我熟悉的祖安，警报声和蓝色火花都还在。右边的街道安静得刺耳，一个扎着辫子的女孩正站在阳光下。\n\n我可以留下来查清主世界的裂缝，也可以走过去，看看她的人生。',
    accent: '#A9B9EF',
    choices: [
      { id: 'square_tower', label: '留在原本的时间线', hint: '调查失控的信号塔', nextId: 'lighthouse', insightDelta: 0, trustDelta: 0, setTimeline: 'main' },
      { id: 'square_keeper', label: '走进另一条时间线', hint: '遇见 Powder，得到她的笔记', nextId: 'keeper', insightDelta: 0, trustDelta: 0, setTimeline: 'alternate', grantClue: 'powder_note' }
    ]
  },
  {
    id: 'lighthouse', chapter: '第二章 · 主时间线', title: '蓝色警报', location: '祖安 · 旧信号塔',
    narrative: '这里还是我认识的世界。信号塔的机器正把两个宇宙拉向同一个坐标。屏幕上跳出一份被隐藏的实验报告：有人早知道裂缝会吞掉下层街区。\n\n我想把真相留下，哪怕没人愿意听我说。',
    accent: '#79D4E8',
    choices: [
      { id: 'lighthouse_map', label: '按裂缝坐标打开暗门', hint: '调查板推得裂缝坐标 · 进入隐藏实验室', nextId: 'secret_lab', insightDelta: 2, trustDelta: 0, requireDeduction: 'coordinate', setFlag: 'source' },
      { id: 'lighthouse_stairs', label: '沿电缆追查控制室', hint: '绕过锁定界面 · 线索 +1', nextId: 'tunnel', insightDelta: 1, trustDelta: 0 }
    ]
  },
  {
    id: 'keeper', chapter: '第二章 · 另一条时间线', title: '她仍叫 Powder', location: '另一座祖安 · 修理铺',
    narrative: '她抬头时，我差点把手里的工具摔在地上。那张脸属于我，可她的眼睛没有我熟悉的疲惫。蔚在隔壁喊她吃饭，艾克的涂鸦留在窗边。\n\n她把写满修理标记的笔记递给我，问：“你是不是迷路了？”',
    accent: '#E8B9E7',
    choices: [
      { id: 'keeper_diary', label: '告诉她裂缝正在扩大', hint: '交换线索 · 线索 +1，羁绊 +1', nextId: 'alternate_tunnel', insightDelta: 1, trustDelta: 1, setFlag: 'testimony' },
      { id: 'keeper_radio', label: '请求蔚和艾克一起帮忙', hint: '获得艾克校准器 · 羁绊 +2', nextId: 'alternate_tunnel', insightDelta: 0, trustDelta: 2, grantClue: 'calibrator' }
    ]
  },
  {
    id: 'tunnel', chapter: '第三章 · 主时间线', title: '警报下的闸门', location: '主时间线 · 地下机房',
    narrative: '我找到裂缝的主机。闸门正在关闭，一名维修工被困在另一侧。控制台可以导出实验数据，但救人和取证的窗口只剩一次。\n\n我听见另一个世界的钟声，也听见这里的人在呼救。',
    accent: '#73DDE0',
    choices: [
      { id: 'tunnel_record', label: '先导出实验数据', hint: '保存关键证据 · 线索 +2', nextId: 'control', insightDelta: 2, trustDelta: 0, setFlag: 'record' },
      { id: 'tunnel_rescue', label: '先打开闸门救人', hint: '赢得协助 · 羁绊 +2', nextId: 'control', insightDelta: 0, trustDelta: 2, setFlag: 'rescued' }
    ]
  },
  {
    id: 'alternate_tunnel', chapter: '第三章 · 另一条时间线', title: '未发生的爆炸', location: '另一条时间线 · 时钟工坊',
    narrative: 'Powder 的工坊里也有一台相同的机器，但这里的实验从未失控。现在它却开始跟随我的晶体一起震动。\n\n如果我只顾着带走答案，这座安静的祖安也会被卷进来。她把一把扳手放进我手里，等我决定。',
    accent: '#E8B9E7',
    choices: [
      { id: 'alt_record', label: '用稳定方案同步两台机器', hint: '调查板推得稳定方案 · 进入协作工坊', nextId: 'shared_workshop', insightDelta: 2, trustDelta: 0, requireDeduction: 'stabilization', setFlag: 'record' },
      { id: 'alt_protect', label: '和 Powder 一起稳住机器', hint: '保护这条时间线 · 羁绊 +2', nextId: 'control', insightDelta: 0, trustDelta: 2, setFlag: 'protected' }
    ]
  },
  {
    id: 'secret_lab', chapter: '第三章 · 主时间线', title: '墙后的第二份真相', location: '主时间线 · 隐藏实验室',
    narrative: '裂缝坐标在信号塔墙上拼出一扇暗门。里面的屏幕还亮着：实验不是一次事故，而是有人故意把风险留给祖安。\n\n我可以带走完整日志，也可以先救出被困的维修员。无论怎样，这间屋子都不会再安静。',
    accent: '#E6C278',
    choices: [
      { id: 'secret_publish', label: '复制完整实验日志', hint: '真相线索 +2', nextId: 'tunnel', insightDelta: 2, trustDelta: 0, setFlag: 'full_log' },
      { id: 'secret_help', label: '带维修员离开暗室', hint: '关系羁绊 +2', nextId: 'tunnel', insightDelta: 0, trustDelta: 2, setFlag: 'engineer' }
    ]
  },
  {
    id: 'shared_workshop', chapter: '第三章 · 另一条时间线', title: '同一张工作台', location: '另一座祖安 · 协作工坊',
    narrative: '我把稳定方案摊开，Powder 读懂了我留下的空白。艾克调好两边的时钟，蔚守着门口。\n\n这一次，我不必一个人拧紧所有螺丝。只要选好最后一步，裂缝就有机会变成一座桥。',
    accent: '#E8B9E7',
    choices: [
      { id: 'shared_sync', label: '请大家一起校准输出', hint: '关系羁绊 +2', nextId: 'control', insightDelta: 0, trustDelta: 2, setFlag: 'team_sync' },
      { id: 'shared_copy', label: '记下完整校准数据', hint: '真相线索 +2', nextId: 'control', insightDelta: 2, trustDelta: 0, setFlag: 'calibration_data' }
    ]
  },
  {
    id: 'control', chapter: '终章 · 我会是谁', title: '最后一次拨动指针', location: '两条时间线 · 裂缝核心',
    narrative: '两座祖安正在重叠。旧频道里，两个我的声音终于同时出现。机器只允许一次稳定的输出：公开证据、协力修复、独自切断，或借助稳定方案留下一扇门。\n\n这一次，答案不该由过去替我写好。',
    accent: '#F2C985',
    choices: [
      { id: 'control_truth', label: '把主世界的证据公之于众', hint: '主时间线、裂缝坐标且线索 ≥5', nextId: 'ending_truth', insightDelta: 0, trustDelta: 0, requireInsight: 5, requireTimeline: 'main', requireDeduction: 'coordinate' },
      { id: 'control_people', label: '与另一世界的同伴协力修复', hint: '另一条时间线且羁绊 ≥4 · 守住两个世界', nextId: 'ending_people', insightDelta: 0, trustDelta: 0, requireTrust: 4, requireTimeline: 'alternate' },
      { id: 'control_bridge', label: '让两座世界保持一扇门', hint: '另一条时间线、稳定方案且羁绊 ≥5', nextId: 'ending_bridge', insightDelta: 0, trustDelta: 0, requireTrust: 5, requireTimeline: 'alternate', requireDeduction: 'stabilization' },
      { id: 'control_silent', label: '独自切断两座世界的连接', hint: '立即阻止重叠 · 代价由我承担', nextId: 'ending_silence', insightDelta: 0, trustDelta: 0 }
    ]
  },
  {
    id: 'ending_truth', chapter: '结局 01 · 被看见的裂缝', title: '真相没有静音键', location: '主时间线 · 祖安',
    narrative: '我把实验记录送上所有广播屏。人们终于知道是谁让两座世界濒临碰撞。裂缝没有立刻消失，但维修队有了坐标，也有了追责的理由。\n\n我还是金克丝。可这一次，我留下的是证据，不是爆炸。',
    accent: '#73DDE0', choices: [], ending: true, endingNote: '主时间线结局：你选择让真相被看见。'
  },
  {
    id: 'ending_people', chapter: '结局 02 · 两个人的回声', title: '另一种可能', location: '另一条时间线 · 祖安',
    narrative: '我、Powder、蔚和艾克把装置一段段拆开。裂缝合上前，她握住我的手，说这里的门仍会为我开着。\n\n我不知道能否留在这个世界。但我第一次相信，自己可以带着新的选择回去。',
    accent: '#E8B9E7', choices: [], ending: true, endingNote: '平行时间线结局：你选择相信身边的人。'
  },
  {
    id: 'ending_silence', chapter: '结局 03 · 蓝色余烬', title: '留给我的火花', location: '时间线交界 · 余震之后',
    narrative: '我切断晶体，墙上的两座祖安各自退回原位。没人会记得它们差点相撞，也没人能证明那女孩曾和我说话。\n\n掌心还留着一点蓝光。我把它收好，继续往前走。',
    accent: '#A9B4C8', choices: [], ending: true, endingNote: '共同结局：你独自承担关闭裂缝的代价。'
  },
  {
    id: 'ending_bridge', chapter: '结局 04 · 留在门边的人', title: '门没有关上', location: '两条时间线 · 重合处',
    narrative: '我和 Powder 轮流守着校准器。裂缝缩成一扇只容一个人通过的小门，两个祖安终于不再互相吞噬。\n\n她说，总会有一天，我可以带着自己的名字来敲门。我笑了笑，把门把手交给了她。',
    accent: '#C7B8F0', choices: [], ending: true, endingNote: '调查板专属结局：你用共同的推论保留了两个世界的联系。'
  }
];
