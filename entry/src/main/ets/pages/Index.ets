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
    Column({ space: 4 }) {
      Text(this.value.toString().padStart(2, '0'))
        .fontSize(34).fontWeight(FontWeight.Bold).fontColor(this.accent)
      Text(this.label).fontSize(12).fontColor('#BAC5D4')
    }.width('48%').alignItems(HorizontalAlign.Start)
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
        Stack({ alignContent: Alignment.BottomStart }) {
          Image($r('app.media.jinx_graffiti_cover'))
            .width('100%').height(500).objectFit(ImageFit.Cover)
          Column() {
            Row() {
              Text('✦  ZAUN / TWO TIMELINES')
                .fontSize(11).letterSpacing(2).fontColor('#7BE8F2')
                .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                .backgroundColor('#0C1222CC')
              Blank()
              Text('INTERACTIVE / 01')
                .fontSize(10).fontColor('#F3B0DB')
                .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                .backgroundColor('#0C1222CC')
            }.width('100%')
            Blank()
            Text('✕  JINX WAS HERE')
              .fontSize(12).fontWeight(FontWeight.Bold).letterSpacing(2)
              .fontColor('#F18CCB').width('100%')
            Text('蓝焰回声')
              .fontSize(53).fontWeight(FontWeight.Bold).fontColor('#FFFFFF')
              .width('100%').margin({ top: 8 })
            Text('如果另一个我，走上了不同的路。')
              .fontSize(16).fontColor('#F4E9FA').width('100%')
              .margin({ top: 8 })
            Text('〰〰〰  ✕  另一边的我在等答案')
              .fontSize(12).fontColor('#7BE8F2').width('100%')
              .margin({ top: 17 })
          }.width('100%').height(500)
          .padding({ left: 24, right: 24, top: 24, bottom: 32 })
        }.width('100%').height(500)

        Column({ space: 0 }) {
          Text('01 / 按下播放键')
            .fontSize(12).letterSpacing(2).fontColor('#EE8FC7')
            .width('100%').margin({ top: 19, bottom: 13 })
          Button(this.state.decisions.length > 0 ? '继续我的故事  ↗' : '开始我的故事  ↗')
            .width('100%').height(58).fontSize(18).fontWeight(FontWeight.Bold)
            .fontColor('#0D1928').backgroundColor('#72E0ED').borderRadius(4)
            .onClick(() => { router.pushUrl({ url: 'pages/Story' }); })

          Row() {
            HomeMetric({ label: '真相线索', value: this.state.insight, accent: '#7BE1D1' })
            HomeMetric({ label: '关系羁绊', value: this.state.trust, accent: '#F18CCB' })
          }.width('100%').margin({ top: 24, bottom: 12 })
          Text('✕  ─────────  ✦  ─────────  ✕')
            .fontSize(11).fontColor('#5185A2').width('100%')

          Row() {
            Column({ space: 6 }) {
              Text('02 / 裂缝调查板').fontSize(20).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
              Text(`${this.state.clues.length}/${CLUES.length} 条线索   ·   ${this.state.deductions.length}/${DEDUCTIONS.length} 条推论`)
                .fontSize(12).fontColor('#A8B8CA')
            }.alignItems(HorizontalAlign.Start)
            Blank()
            Text('去推理 ↗').fontSize(14).fontWeight(FontWeight.Bold).fontColor('#79E1E5')
          }.width('100%').padding({ top: 23, bottom: 20 })
          .onClick(() => { router.pushUrl({ url: 'pages/Board' }); })
          Text('〰〰〰〰〰  ✕').fontSize(11).fontColor('#EE8FC7').width('100%')

          Row() {
            Column({ space: 6 }) {
              Text('03 / 时间线档案').fontSize(20).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
              Text(`${this.state.unlockedEndings.length}/${StoryEngine.endingCount()} 个结局已解锁`)
                .fontSize(12).fontColor('#A8B8CA')
            }.alignItems(HorizontalAlign.Start)
            Blank()
            Text('去翻阅 ↗').fontSize(14).fontWeight(FontWeight.Bold).fontColor('#F18CCB')
          }.width('100%').padding({ top: 23, bottom: 20 })
          .onClick(() => { router.pushUrl({ url: 'pages/Archive' }); })

          Text('金克丝的架空支线 · 进度自动保存于本机')
            .fontSize(11).fontColor('#7588A2').width('100%')
            .margin({ top: 20, bottom: 32 })
        }.width('100%').padding({ left: 24, right: 24 })
      }.width('100%')
    }.width('100%').height('100%').backgroundColor('#0C1222')
  }
}
