import { promptAction, router } from '@kit.ArkUI';
import { StoryChoice, StoryScene, StoryState } from '../model/StoryModel';
import { StoryEngine } from '../service/StoryEngine';
import { StoryRepository } from '../service/StoryRepository';
import { CLUES, DEDUCTIONS } from '../data/ClueContent';
import { STORY_SCENES } from '../data/StoryContent';

@Entry
@Component
struct Story {
  @State state: StoryState = StoryEngine.fresh();
  @State busy: boolean = false;
  private scroller: Scroller = new Scroller();

  onPageShow(): void {
    this.state = StoryRepository.load(getContext(this));
  }

  private tint(): string {
    return this.state.timelineId === 'alternate' ? '#EE88CA' : '#6DDCF2';
  }

  private async select(choice: StoryChoice): Promise<void> {
    if (this.busy) { return; }
    const result = StoryEngine.choose(this.state, choice.id);
    if (!result.ok) {
      promptAction.showToast({ message: result.message });
      return;
    }
    this.busy = true;
    try {
      await StoryRepository.save(getContext(this), result.state);
      this.state = result.state;
      this.scroller.scrollTo({ xOffset: 0, yOffset: 0 });
      promptAction.showToast({ message: result.message });
    } catch (_) {
      promptAction.showToast({ message: '保存失败，请重试选择' });
    } finally {
      this.busy = false;
    }
  }

  private async restart(): Promise<void> {
    if (this.busy) { return; }
    this.busy = true;
    const next = StoryEngine.fresh(this.state);
    try {
      await StoryRepository.save(getContext(this), next);
      this.state = next;
      this.scroller.scrollTo({ xOffset: 0, yOffset: 0 });
      promptAction.showToast({ message: '新旅程已开始' });
    } catch (_) {
      promptAction.showToast({ message: '保存失败，请稍后重试' });
    } finally {
      this.busy = false;
    }
  }

  @Builder
  private choiceCard(choice: StoryChoice) {
    Column({ space: 8 }) {
      Text(`↗  ${choice.id.toUpperCase().replace('_', ' / ')}`)
        .fontSize(10).letterSpacing(1).fontColor(this.tint()).width('100%')
      Row({ space: 10 }) {
        Text(choice.label).fontSize(17).fontWeight(FontWeight.Medium)
          .fontColor(StoryEngine.availability(choice, this.state).enabled ? '#F2F5FA' : '#8492A7')
          .layoutWeight(1)
        Text(StoryEngine.availability(choice, this.state).enabled ? '选这条 ↗' : '锁定')
          .fontSize(12).fontWeight(FontWeight.Bold)
          .fontColor(StoryEngine.availability(choice, this.state).enabled ? '#0C1222' : '#A9B3C2')
          .padding({ left: 10, right: 10, top: 7, bottom: 7 })
          .backgroundColor(StoryEngine.availability(choice, this.state).enabled ? this.tint() : '#3C4658')
          .borderRadius(8)
      }.width('100%')
      Text(StoryEngine.availability(choice, this.state).enabled ? choice.hint : StoryEngine.availability(choice, this.state).reason)
        .fontSize(12).fontColor('#9EACC3').width('100%')
      Text('〰〰〰〰〰  ✕')
        .fontSize(12).fontColor(StoryEngine.availability(choice, this.state).enabled ? this.tint() : '#596474')
        .width('100%')
    }
    .width('100%').padding({ left: 8, right: 8, top: 14, bottom: 5 }).margin({ bottom: 17 })
    .onClick(() => { this.select(choice); })
  }

  build() {
    Stack() {
      Image($r('app.media.graffiti_edge'))
        .width('100%').height('100%').objectFit(ImageFit.Fill).opacity(0.32)
      Column() {
      Row() {
        Text('←').fontSize(25).fontColor('#F2F5FA')
          .onClick(() => { router.back(); })
        Blank()
        Text('✕ 蓝焰回声').fontSize(14).fontWeight(FontWeight.Medium).fontColor(this.tint())
        Blank()
        Row({ space: 14 }) {
          Text('调查板').fontSize(13).fontColor(this.tint())
            .onClick(() => { router.pushUrl({ url: 'pages/Board' }); })
          Text('图鉴').fontSize(13).fontColor(this.tint())
            .onClick(() => { router.pushUrl({ url: 'pages/Archive' }); })
        }
      }.width('100%').padding({ left: 24, right: 24, top: 18, bottom: 18 })

      Scroll(this.scroller) {
        Column({ space: 0 }) {
          Row() {
            Text('JINX / FIELD NOTES').fontSize(10).letterSpacing(2).fontColor(this.tint())
            Blank()
            Text('✦  ✕  ✦').fontSize(16).fontColor('#DC73B7')
          }.width('100%').margin({ top: 10, bottom: 8 })

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).chapter)
            .fontSize(12).letterSpacing(2).fontColor(this.tint())
            .width('100%')

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).title)
            .fontSize(34).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            .width('100%').margin({ top: 8 })

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).location)
            .fontSize(13).fontColor('#9EACC3')
            .width('100%').margin({ top: 6 })

          Text(this.state.timelineId === 'main' ? '当前：主时间线' :
            this.state.timelineId === 'alternate' ? '当前：另一条时间线' : '当前：时间线尚未确定')
            .fontSize(12).fontColor(this.tint()).width('100%').margin({ top: 8 })

          Row({ space: 18 }) {
            Text(`线索  ${this.state.insight}`).fontSize(12).fontColor('#7BE1D1')
            Text(`羁绊  ${this.state.trust}`).fontSize(12).fontColor('#E8A79C')
            Blank()
            Text(`探索 ${this.state.visited.length}/${STORY_SCENES.length}`).fontSize(12).fontColor('#9EACC3')
          }.width('100%').margin({ top: 16, bottom: 12 })

          Text(`线索卡 ${this.state.clues.length}/${CLUES.length}  ·  推论 ${this.state.deductions.length}/${DEDUCTIONS.length}`)
            .fontSize(12).fontColor('#A9B9EF').width('100%').margin({ bottom: 8 })

          Column({ space: 0 }) {
            Row() {
              Text('“').fontSize(34).fontColor(this.tint())
              Blank()
              Text('我把这一页记下来了  /  JINX')
                .fontSize(11).letterSpacing(1).fontColor(this.tint())
            }.width('100%')
            Text((StoryEngine.scene(this.state.currentId) as StoryScene).narrative)
              .fontSize(17).lineHeight(29).fontColor('#F0EFF4')
              .width('100%').padding({ left: 7, right: 7, bottom: 10 })
            Text('✕  ──────  ↗  ──────  ✦')
              .fontSize(12).fontColor(this.tint()).width('100%')
          }.width('100%')

          if ((StoryEngine.scene(this.state.currentId) as StoryScene).ending) {
            Text((StoryEngine.scene(this.state.currentId) as StoryScene).endingNote || '')
              .fontSize(15).fontColor(this.tint()).width('100%')
              .margin({ top: 24, bottom: 26 })
            Button('再走一条路  →')
              .width('100%').height(54).fontSize(16)
              .fontColor('#122132').backgroundColor(this.tint()).borderRadius(13)
              .onClick(() => { this.restart(); })
          } else {
            Text('✕  下一笔由我决定').fontSize(14).fontWeight(FontWeight.Medium)
              .fontColor(this.tint()).width('100%').margin({ top: 19, bottom: 10 })
            ForEach((StoryEngine.scene(this.state.currentId) as StoryScene).choices,
              (choice: StoryChoice) => { this.choiceCard(choice) },
              (choice: StoryChoice) => choice.id)
          }

          Text('选择后自动保存 · 退出应用也可继续')
            .fontSize(11).fontColor('#71829B')
            .margin({ top: 26, bottom: 35 })
        }.width('100%').padding({ left: 24, right: 24 })
      }.layoutWeight(1).width('100%')
      }.width('100%').height('100%')
    }.width('100%').height('100%').backgroundColor('#0C1222')
  }
}
