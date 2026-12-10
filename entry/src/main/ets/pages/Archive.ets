import { router } from '@kit.ArkUI';
import { StoryScene, StoryState } from '../model/StoryModel';
import { STORY_SCENES } from '../data/StoryContent';
import { StoryEngine } from '../service/StoryEngine';
import { StoryRepository } from '../service/StoryRepository';

@Entry
@Component
struct Archive {
  @State state: StoryState = StoryEngine.fresh();

  onPageShow(): void {
    this.state = StoryRepository.load(getContext(this));
  }

  @Builder
  private endingCard(scene: StoryScene, index: number) {
    Column({ space: 11 }) {
      Row() {
        Text(`0${index + 1}`).fontSize(13).fontColor('#7BE1D1')
        Blank()
        Text(this.state.unlockedEndings.includes(scene.id) ? '已解锁' : '尚未发现')
          .fontSize(11).fontColor('#9EACC3')
      }.width('100%')
      Text(this.state.unlockedEndings.includes(scene.id) ? scene.title : '？？？')
        .fontSize(21).fontWeight(FontWeight.Bold).fontColor('#F2F5FA').width('100%')
      Text(this.state.unlockedEndings.includes(scene.id) ? scene.endingNote || '' : '沿着不同的选择继续探索，揭开这个结局。')
        .fontSize(13).fontColor('#9EACC3').width('100%')
    }.width('100%').padding(20).backgroundColor('#1D3044').borderRadius(18)
  }

  build() {
    Column() {
      Row() {
        Text('←').fontSize(25).fontColor('#F2F5FA').onClick(() => { router.back(); })
        Blank()
        Text('时间线档案').fontSize(15).fontColor('#F2F5FA')
        Blank()
        Text('     ')
      }.width('100%').padding({ left: 24, right: 24, top: 18, bottom: 18 })

      Scroll() {
        Column({ space: 17 }) {
          Text('每一条时间线，\n都有另一种可能。')
            .fontSize(31).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            .width('100%').margin({ top: 22, bottom: 6 })
          Text(`已解锁 ${this.state.unlockedEndings.length} / ${StoryEngine.endingCount()} 个结局`)
            .fontSize(13).fontColor('#7BE1D1').width('100%')
            .margin({ bottom: 13 })
          ForEach(STORY_SCENES.filter((item: StoryScene) => item.ending),
            (scene: StoryScene, index: number) => { this.endingCard(scene, index) },
            (scene: StoryScene) => scene.id)
          Text(`已走过 ${this.state.visited.length} 个剧情节点`)
            .fontSize(12).fontColor('#9EACC3')
            .width('100%').margin({ top: 10, bottom: 35 })
        }.width('100%').padding({ left: 24, right: 24 })
      }.layoutWeight(1).width('100%')
    }.width('100%').height('100%').backgroundColor('#101A2B')
  }
}
