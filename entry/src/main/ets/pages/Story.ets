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

  onPageShow(): void {
    this.state = StoryRepository.load(getContext(this));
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
      Row() {
        Text(choice.label).fontSize(17).fontWeight(FontWeight.Medium)
          .fontColor(StoryEngine.availability(choice, this.state).enabled ? '#F2F5FA' : '#8492A7')
        Blank()
        Text(StoryEngine.availability(choice, this.state).enabled ? '↗' : '锁')
          .fontSize(18).fontColor(StoryEngine.availability(choice, this.state).enabled ? '#7BE1D1' : '#8492A7')
      }.width('100%')
      Text(StoryEngine.availability(choice, this.state).enabled ? choice.hint : StoryEngine.availability(choice, this.state).reason)
        .fontSize(12).fontColor('#9EACC3').width('100%')
    }
    .width('100%').padding(18).margin({ bottom: 12 })
    .backgroundColor(StoryEngine.availability(choice, this.state).enabled ? '#1D3044' : '#1A2534')
    .borderRadius(16)
    .onClick(() => { this.select(choice); })
  }

  build() {
    Column() {
      Row() {
        Text('←').fontSize(25).fontColor('#F2F5FA')
          .onClick(() => { router.back(); })
        Blank()
        Text('蓝焰回声').fontSize(14).fontWeight(FontWeight.Medium).fontColor('#F2F5FA')
        Blank()
        Row({ space: 14 }) {
          Text('调查板').fontSize(13).fontColor('#7BE1D1')
            .onClick(() => { router.pushUrl({ url: 'pages/Board' }); })
          Text('图鉴').fontSize(13).fontColor('#7BE1D1')
            .onClick(() => { router.pushUrl({ url: 'pages/Archive' }); })
        }
      }.width('100%').padding({ left: 24, right: 24, top: 18, bottom: 18 })

      Scroll() {
        Column({ space: 0 }) {
          Text((StoryEngine.scene(this.state.currentId) as StoryScene).chapter)
            .fontSize(12).letterSpacing(2).fontColor('#7BE1D1')
            .width('100%').margin({ top: 28 })

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).title)
            .fontSize(34).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            .width('100%').margin({ top: 17 })

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).location)
            .fontSize(13).fontColor('#9EACC3')
            .width('100%').margin({ top: 11 })

          Text(this.state.timelineId === 'main' ? '当前：主时间线' :
            this.state.timelineId === 'alternate' ? '当前：另一条时间线' : '当前：时间线尚未确定')
            .fontSize(12).fontColor('#A9B9EF').width('100%').margin({ top: 15 })

          Row({ space: 18 }) {
            Text(`线索  ${this.state.insight}`).fontSize(12).fontColor('#7BE1D1')
            Text(`羁绊  ${this.state.trust}`).fontSize(12).fontColor('#E8A79C')
            Blank()
            Text(`探索 ${this.state.visited.length}/${STORY_SCENES.length}`).fontSize(12).fontColor('#9EACC3')
          }.width('100%').margin({ top: 32, bottom: 24 })

          Text(`线索卡 ${this.state.clues.length}/${CLUES.length}  ·  推论 ${this.state.deductions.length}/${DEDUCTIONS.length}`)
            .fontSize(12).fontColor('#A9B9EF').width('100%').margin({ bottom: 18 })

          Text((StoryEngine.scene(this.state.currentId) as StoryScene).narrative)
            .fontSize(17).lineHeight(30).fontColor('#E4EBF4')
            .width('100%').padding(22)
            .backgroundColor('#1D3044').borderRadius(22)

          if ((StoryEngine.scene(this.state.currentId) as StoryScene).ending) {
            Text((StoryEngine.scene(this.state.currentId) as StoryScene).endingNote || '')
              .fontSize(15).fontColor('#7BE1D1').width('100%')
              .margin({ top: 24, bottom: 26 })
            Button('再走一条路  →')
              .width('100%').height(54).fontSize(16)
              .fontColor('#122132').backgroundColor('#7BE1D1').borderRadius(16)
              .onClick(() => { this.restart(); })
          } else {
            Text('你的选择').fontSize(14).fontWeight(FontWeight.Medium)
              .fontColor('#9EACC3').width('100%').margin({ top: 32, bottom: 15 })
            ForEach((StoryEngine.scene(this.state.currentId) as StoryScene).choices,
              (choice: StoryChoice) => { this.choiceCard(choice) },
              (choice: StoryChoice) => choice.id)
          }

          Text('选择后自动保存 · 退出应用也可继续')
            .fontSize(11).fontColor('#71829B')
            .margin({ top: 26, bottom: 35 })
        }.width('100%').padding({ left: 24, right: 24 })
      }.layoutWeight(1).width('100%')
    }
    .width('100%').height('100%').backgroundColor('#101A2B')
  }
}
