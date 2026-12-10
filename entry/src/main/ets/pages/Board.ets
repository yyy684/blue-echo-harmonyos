import { promptAction, router } from '@kit.ArkUI';
import { CLUES, DEDUCTIONS } from '../data/ClueContent';
import { ClueDefinition, DeductionDefinition, StoryState } from '../model/StoryModel';
import { StoryEngine } from '../service/StoryEngine';
import { StoryRepository } from '../service/StoryRepository';

@Entry
@Component
struct Board {
  @State state: StoryState = StoryEngine.fresh();
  @State selected: string[] = [];
  @State busy: boolean = false;

  onPageShow(): void {
    this.state = StoryRepository.load(getContext(this));
    this.selected = [];
  }

  private clueTitle(id: string): string {
    const clue = CLUES.find((item: ClueDefinition) => item.id === id);
    return clue ? clue.title : id;
  }

  private toggleClue(id: string): void {
    if (!this.state.clues.includes(id)) {
      promptAction.showToast({ message: '先在剧情中发现这条线索' });
      return;
    }
    if (this.selected.includes(id)) {
      this.selected = this.selected.filter((item: string) => item !== id);
      return;
    }
    if (this.selected.length >= 2) {
      promptAction.showToast({ message: '一次只能连接两条线索' });
      return;
    }
    this.selected = [...this.selected, id];
  }

  private async combine(): Promise<void> {
    if (this.busy) { return; }
    const result = StoryEngine.deduce(this.state, this.selected);
    if (!result.ok) {
      promptAction.showToast({ message: result.message });
      return;
    }
    this.busy = true;
    try {
      await StoryRepository.save(getContext(this), result.state);
      this.state = result.state;
      this.selected = [];
      promptAction.showToast({ message: result.message });
    } catch (_) {
      promptAction.showToast({ message: '推论保存失败，请重试' });
    } finally {
      this.busy = false;
    }
  }

  @Builder
  private clueCard(clue: ClueDefinition) {
    Column({ space: 9 }) {
      Row() {
        Text(this.state.clues.includes(clue.id) ? clue.source : '尚未发现')
          .fontSize(11).letterSpacing(1).fontColor(clue.accent)
        Blank()
        Text(this.selected.includes(clue.id) ? '● 已选择' :
          this.state.clues.includes(clue.id) ? '点击选择' : '锁')
          .fontSize(11).fontColor(this.selected.includes(clue.id) ? '#7BE1D1' : '#8492A7')
      }.width('100%')
      Text(this.state.clues.includes(clue.id) ? clue.title : '未知线索')
        .fontSize(20).fontWeight(FontWeight.Bold).fontColor('#F2F5FA').width('100%')
      Text(this.state.clues.includes(clue.id) ? clue.description : '沿着不同的选择探索两座祖安。')
        .fontSize(12).lineHeight(20).fontColor('#9EACC3').width('100%')
    }
    .width('100%').padding(19).margin({ bottom: 12 })
    .backgroundColor(this.selected.includes(clue.id) ? '#24445A' : '#1D3044')
    .border({ width: 2, color: this.selected.includes(clue.id) ? '#7BE1D1' : '#1D3044' })
    .borderRadius(18)
    .onClick(() => { this.toggleClue(clue.id); })
  }

  @Builder
  private deductionCard(deduction: DeductionDefinition) {
    Row() {
      Column({ space: 7 }) {
        Text(this.state.deductions.includes(deduction.id) ? deduction.title : '尚未形成的推论')
          .fontSize(16).fontWeight(FontWeight.Medium).fontColor('#F2F5FA').width('100%')
        Text(this.state.deductions.includes(deduction.id) ? deduction.description :
          '选择两条相关线索，在上方连接。')
          .fontSize(12).lineHeight(19).fontColor('#9EACC3').width('100%')
      }.layoutWeight(1).alignItems(HorizontalAlign.Start)
      Text(this.state.deductions.includes(deduction.id) ? '✓' : '？')
        .fontSize(19).fontColor('#7BE1D1').margin({ left: 14 })
    }
    .width('100%').padding(19).margin({ bottom: 12 })
    .backgroundColor('#17263A').borderRadius(18)
  }

  build() {
    Column() {
      Row() {
        Text('←').fontSize(25).fontColor('#F2F5FA').onClick(() => { router.back(); })
        Blank()
        Text('裂缝调查板').fontSize(15).fontColor('#F2F5FA')
        Blank()
        Text('  ')
      }.width('100%').padding({ left: 24, right: 24, top: 18, bottom: 18 })

      Scroll() {
        Column({ space: 0 }) {
          Text('CONNECT THE ECHOES').fontSize(11).letterSpacing(2)
            .fontColor('#7BE1D1').width('100%').margin({ top: 22 })
          Text('让线索连成另一种可能。')
            .fontSize(28).fontWeight(FontWeight.Bold).fontColor('#F2F5FA')
            .width('100%').margin({ top: 14 })
          Text(`已发现 ${this.state.clues.length} / ${CLUES.length} 条线索  ·  已完成 ${this.state.deductions.length} / ${DEDUCTIONS.length} 条推论`)
            .fontSize(12).fontColor('#A9B9EF').width('100%').margin({ top: 15, bottom: 29 })

          Text('线索卡片').fontSize(15).fontWeight(FontWeight.Medium)
            .fontColor('#F2F5FA').width('100%').margin({ bottom: 15 })
          ForEach(CLUES, (clue: ClueDefinition) => { this.clueCard(clue) },
            (clue: ClueDefinition) => clue.id)

          Text(this.selected.length === 0 ? '选择两条已发现的线索' :
            this.selected.map((id: string) => this.clueTitle(id)).join('  ＋  '))
            .fontSize(13).fontColor('#7BE1D1').width('100%')
            .margin({ top: 11, bottom: 15 })
          Button('连接线索，形成推论  →')
            .width('100%').height(54).fontSize(16).fontWeight(FontWeight.Medium)
            .fontColor('#122132').backgroundColor('#7BE1D1').borderRadius(16)
            .onClick(() => { this.combine(); })

          Text('推论记录').fontSize(15).fontWeight(FontWeight.Medium)
            .fontColor('#F2F5FA').width('100%').margin({ top: 37, bottom: 15 })
          ForEach(DEDUCTIONS, (deduction: DeductionDefinition) => { this.deductionCard(deduction) },
            (deduction: DeductionDefinition) => deduction.id)
          Text('推论会自动保存，并改变后续可选的剧情。')
            .fontSize(11).fontColor('#71829B').width('100%').margin({ top: 12, bottom: 38 })
        }.width('100%').padding({ left: 24, right: 24 })
      }.layoutWeight(1).width('100%')
    }.width('100%').height('100%').backgroundColor('#101A2B')
  }
}
