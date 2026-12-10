import { router } from '@kit.ArkUI';
import { StoryState } from '../model/StoryModel';
import { StoryEngine } from '../service/StoryEngine';
import { StoryRepository } from '../service/StoryRepository';
import { CLUES, DEDUCTIONS } from '../data/ClueContent';

@Component
struct HomeMetric {
  @Prop label: string = '';
  @Prop value: number = 0;
  @Prop accent: string = '#7BE1D1';

  build() {
    Column({ space: 7 }) {
      Text(this.value.toString().padStart(2, '0'))
        .fontSize(28).fontWeight(FontWeight.Bold).fontColor(this.accent)
      Text(this.label).fontSize(12).fontColor('#9EACC3')
    }
    .width('47%').padding({ top: 18, bottom: 18 })
    .backgroundColor('#17263A').borderRadius(18)
  }
}

@Entry
@Component
struct Index {
  @State state: StoryState = StoryEngine.fresh();

  onPageShow(): void {
    this.state = StoryRepository.load(getContext(this));
  }

  build() {
    Scroll() {
      Column({ space: 0 }) {
        Row() {
          Text('ZAUN / TWO TIMELINES').fontSize(11).fontWeight(FontWeight.Medium)
            .letterSpacing(2).fontColor('#7BE1D1')
          Blank()
          Text('互动剧情 · 01').fontSize(11).fontColor('#9EACC3')
        }
        .width('100%').margin({ top: 24, bottom: 44 })

        Text('蓝焰回声')
          .fontSize(46).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
          .width('100%')
        Text('如果另一个我，走上了不同的路。')
          .fontSize(16).fontColor('#A9B8CC').margin({ top: 12 })
          .width('100%')

        Column({ space: 14 }) {
          Row() {
            Text('旧 频 道 的 另 一 个 声 音').fontSize(12).fontColor('#7BE1D1')
            Blank()
            Text('● LIVE').fontSize(11).fontColor('#E8A79C')
          }.width('100%')
          Text('祖安的墙里传来另一个我的声音。\n她说自己叫 Powder。')
            .fontSize(20).fontWeight(FontWeight.Medium).lineHeight(32)
            .fontColor('#F2F5FA').width('100%')
          Text('以金克丝的视角，走进两条时间线，决定它们的未来。')
            .fontSize(13).lineHeight(21).fontColor('#9EACC3').width('100%')
        }
        .width('100%').padding(22).backgroundColor('#1D3044')
        .borderRadius(22).margin({ top: 38 })

        Button(this.state.decisions.length > 0 ? '继续探索  →' : '开始探索  →')
          .width('100%').height(56).fontSize(17).fontWeight(FontWeight.Bold)
          .fontColor('#122132').backgroundColor('#7BE1D1')
          .borderRadius(16).margin({ top: 22 })
          .onClick(() => { router.pushUrl({ url: 'pages/Story' }); })

        Row({ space: 12 }) {
          HomeMetric({ label: '真相线索', value: this.state.insight, accent: '#7BE1D1' })
          HomeMetric({ label: '关系羁绊', value: this.state.trust, accent: '#E8A79C' })
        }.width('100%').margin({ top: 30 })

        Row() {
          Column({ space: 6 }) {
            Text('裂缝调查板').fontSize(19).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            Text(`${this.state.clues.length} / ${CLUES.length} 条线索 · ${this.state.deductions.length} / ${DEDUCTIONS.length} 条推论`)
              .fontSize(12).fontColor('#9EACC3')
          }.alignItems(HorizontalAlign.Start)
          Blank()
          Text('推理  →').fontSize(14).fontColor('#7BE1D1')
        }
        .width('100%').padding({ top: 27, bottom: 27, left: 22, right: 22 })
        .backgroundColor('#1D3044').borderRadius(18).margin({ top: 16 })
        .onClick(() => { router.pushUrl({ url: 'pages/Board' }); })

        Row() {
          Column({ space: 6 }) {
            Text('时间线档案').fontSize(19).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            Text(`${this.state.unlockedEndings.length} / ${StoryEngine.endingCount()} 个结局已解锁`)
              .fontSize(12).fontColor('#9EACC3')
          }.alignItems(HorizontalAlign.Start)
          Blank()
          Text('查看  →').fontSize(14).fontColor('#7BE1D1')
        }
        .width('100%').padding({ top: 27, bottom: 27, left: 22, right: 22 })
        .backgroundColor('#17263A').borderRadius(18).margin({ top: 16, bottom: 34 })
        .onClick(() => { router.pushUrl({ url: 'pages/Archive' }); })

        Text('架空支线互动故事 · 所有进度自动保存在本机')
          .fontSize(11).fontColor('#71829B').margin({ bottom: 26 })
      }
      .width('100%').padding({ left: 24, right: 24 })
    }
    .width('100%').height('100%').backgroundColor('#101A2B')
  }
}
