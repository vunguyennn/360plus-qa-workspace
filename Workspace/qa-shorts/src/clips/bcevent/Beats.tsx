import React from 'react';
import { C, Ic, Badge } from '../smartphone/art';
import { HP, Au, Chip, Note, Chain } from '../smartphone/web';
import { DocGap } from '../smartphone/Heroes2';
import { BcLap, BcWin, ClockFace, Stat } from './Bc';
import {
  Chips, ChatCard, TimeBar, AdoToForm, ClockForm, TimeAxis, DocFan, TwoDocs, TwoClocks, Conflict, Say, Cards3, SheetBot, Wb, Risk, CaseCard, CASES,
  Trio, Rep, RowDetail, OneRow, BugDraft, DupCheck, Alert, TwoRules, TimelineAB, BuildVs, RegRows, Archive, Loop, TwoPaths, ReqDoc, GptRule, PairBc,
  SameTitle, Handover, ExpAct, AiHelps, Close2,
} from './Bc2';

// [first sentence of the beat, drawing, optional frame offset after that sentence starts]
export type BeatDef = [number, (p: HP) => React.ReactNode, number?];

const lap = (props: Record<string, unknown>, chip?: { text: string; icon?: string; y?: number; fill?: string; color?: string; at?: number }, s = 1, y = 100) => (p: HP) => (
  <g>
    <BcLap t={p.t} s={s} y={y} {...props} />
    {chip && <Au u={p.u} at={chip.at ?? 0.35} dy={14}><Chip x={400} y={chip.y ?? 28} mid text={chip.text} icon={chip.icon} size={28} fill={chip.fill ?? C.hookKey} color={chip.color ?? C.ink} /></Au>}
  </g>
);
const note = (title: string, rows: [string, string, string?][], ok?: boolean) => (p: HP) => <g><Note u={p.u} title={title} rows={rows} ok={ok} /></g>;
const chain = (items: [string, string][]) => (p: HP) => <Chain u={p.u} t={p.t} items={items} />;
const say = (w: 'qa' | 'dev' | 'ba' | 'codex' | 'ai', l: 'qa' | 'dev' | 'ba' | 'codex' | 'ai' | undefined, lines: string[], icon?: string) => (p: HP) => <Say {...p} w={w} l={l} lines={lines} icon={icon} />;
const wb = (head: [string, string], rows: [string, string, ('ok' | 'gap' | 'wait' | '')?][], hi?: number, still?: boolean) => (p: HP) => <Wb {...p} head={head} rows={rows} hi={hi} still={still} />;
const HEAD: [string, string] = ['Case', 'Điểm kiểm tra'];
const rep = (hi: number, extra: Record<string, unknown> = {}) => (p: HP) => <Rep {...p} hi={hi} still={hi >= 0} {...extra} />;
const FORM = { view: 'form' as const };
const DRAFT_FORM = { view: 'form' as const, status: 'Draft', fid: '1058' };

export const BEATS: BeatDef[][] = [
  /* 0 Tin nhắn lúc 14 giờ */ [[0, (p) => <ChatCard {...p} v="in" />]],
  /* 1 Còn một tiếng rưỡi */ [[0, (p) => <TimeBar {...p} />]],
  /* 2 Hai nút quen thuộc */ [
    [0, (p) => <AdoToForm {...p} />],
    [1, lap({ ...FORM, hiBtn: 3 }, { text: 'Hai lựa chọn khá quen', icon: 'question' })],
    [3, lap({ ...FORM, hiBtn: 2 }, { text: 'Chưa có giờ gửi · lưu nháp?', icon: 'question' })],
    [4, (p) => <ClockForm {...p} when="13:30" label="14:00" />],
  ],
  /* 3 Ba việc cần kiểm tra */ [[0, note('Ba việc trước hạn', [['clock', 'Giờ gửi hợp lệ'], ['bell', 'Báo lỗi giờ đã qua'], ['save', 'Lưu nháp']])]],
  /* 4 Giao việc cho Codex */ [
    [0, say('qa', 'codex', ['Chuẩn bị bộ case', 'cho build này'], 'list')],
    [1, chain([['doc', 'Đọc yêu cầu'], ['list', 'Soạn case'], ['play', 'Chạy'], ['chart', 'Báo cáo']])],
  ],
  /* 5 Đọc yêu cầu cùng Codex */ [
    [0, (p) => <DocFan {...p} />],
    [1, lap({ ...FORM, hiBtn: 1, hiField: true }, { text: 'Chọn Schedule for Later để đặt giờ', icon: 'cal' })],
    [2, (p) => <TimeAxis {...p} v="zone" />],
    [3, lap({ ...FORM, when: '13:30', err: true, hiErr: true }, { text: 'Giờ đã qua · phải hiện lỗi', icon: 'bell', fill: C.coralBg, color: C.coral })],
    [4, (p) => <TwoDocs {...p} a={['User Profile', 'person', 'Múi giờ']} b={['Save as Draft', 'save', 'Quy tắc lưu nháp']} />],
  ],
  /* 6 Tương lai theo đồng hồ nào? */ [
    [0, (p) => <TwoClocks {...p} />],
    [3, note('Ghi vào case', [['clock', 'Giờ tham chiếu'], ['pin', 'Múi giờ tài khoản']], true)],
  ],
  /* 7 Làm rõ với BA */ [
    [0, (p) => <DocGap {...p} />],
    [1, (p) => <Conflict {...p} />],
    [3, say('qa', 'ba', ['Cách xử lý khi chọn', 'đúng phút hiện tại?'], 'question')],
    [4, (p) => <TimeAxis {...p} v="pts" />],
  ],
  /* 8 Đúng phút hiện tại */ [
    [0, (p) => <ClockForm {...p} h={14} m={0} sec={20} when="14:00" label="Đồng hồ 14:00:20" />],
    [2, say('qa', 'ba', ['Form hiển thị 14:00,', 'xử lý theo phút hiển thị', 'hay thời điểm thực?'], 'question')],
    [3, (p) => <TimeAxis {...p} v="pts" />],
  ],
  /* 9 Độ phủ ưu tiên */ [
    [0, (p) => <SheetBot {...p} />],
    [1, (p) => <Cards3 {...p} n={2} items={[['clock', 'Giờ đã qua', 'Ưu tiên'], ['clock', 'Giờ tương lai', 'Ưu tiên']]} tones={['ok', 'ok']} />],
    [2, (p) => <Cards3 {...p} items={[['clock', 'Giờ đã qua', 'Ưu tiên'], ['clock', 'Giờ tương lai', 'Ưu tiên'], ['save', 'Lưu nháp', 'Regression']]} tones={['ok', 'ok', 'info']} />],
  ],
  /* 10 Một điểm còn thiếu */ [
    [0, wb(HEAD, [['Giờ đã qua', 'Kết quả cuối luồng', 'ok'], ['Giờ tương lai', 'Form chấp nhận', 'ok'], ['Lưu nháp', 'Mở lại bản nháp', 'ok']])],
    [1, wb(HEAD, [['Giờ đã qua', 'Kết quả cuối luồng', 'ok'], ['Giờ tương lai', 'Form chấp nhận', 'ok'], ['Lưu nháp', 'Mở lại bản nháp', 'ok'], ['Giờ đã qua', 'Thông báo tại trường', 'gap']], 3, true)],
    [2, lap({ ...FORM, when: '13:30', hiErr: true }, { text: 'Thông báo có hiện ngay tại trường?', icon: 'question' })],
    [3, wb(HEAD, [['Giờ đã qua', 'Kết quả cuối luồng', 'ok'], ['Giờ tương lai', 'Form chấp nhận', 'ok'], ['Lưu nháp', 'Mở lại bản nháp', 'ok'], ['Giờ đã qua', 'Thông báo tại trường', 'ok']], 3, true)],
  ],
  /* 11 Vì sao cần ba case */ [
    [0, (p) => <Cards3 {...p} items={[['clock', 'Giờ đã qua'], ['clock', 'Giờ tương lai'], ['save', 'Lưu nháp']]} />],
    [1, (p) => <Risk {...p} k={0} />],
    [2, (p) => <Risk {...p} k={1} />],
    [3, (p) => <Risk {...p} k={2} />],
  ],
  /* 12 Soạn case theo template */ [
    [0, say('codex', undefined, ['Template và quy chuẩn', 'chung của QA Team'], 'book')],
    [1, note('Mỗi case ghi', [['pin', 'Điều kiện đầu vào'], ['db', 'Dữ liệu và bước'], ['eye', 'Kết quả mong đợi'], ['link', 'Nguồn của kỳ vọng']])],
    [2, (p) => <CaseCard {...p} {...CASES.past} />],
    [3, (p) => <CaseCard {...p} {...CASES.future} />],
    [4, (p) => <CaseCard {...p} {...CASES.draft} />],
  ],
  /* 13 Ba loại kết quả */ [
    [0, (p) => <Trio {...p} />],
    [1, (p) => <Trio {...p} hi={0} />],
    [2, (p) => <Trio {...p} hi={1} />],
    [3, (p) => <Trio {...p} hi={2} />],
  ],
  /* 14 QA duyệt nhóm ưu tiên */ [
    [0, note('Rà nhanh nhóm ưu tiên', [['target', 'Phạm vi kiểm thử'], ['list', 'Các bước'], ['db', 'Dữ liệu test'], ['eye', 'Kết quả mong đợi']])],
    [2, (p) => (
      <g>
        <Au u={p.u} at={0.05} sc={0.6}><ClockFace x={400} y={220} r={110} h={14} m={0} /></Au>
        <Chips u={p.u} y={400} items={[['clock', 'Giờ tham chiếu'], ['person', 'Múi giờ tài khoản']]} />
        <Au u={p.u} at={0.7} sc={0.4}><Badge x={520} y={120} n="question" r={32} fill={C.warn} /></Au>
      </g>
    )],
    [3, (p) => <Cards3 {...p} items={[['list', 'Giờ đã qua', 'Event nào?'], ['list', 'Giờ tương lai', 'Event nào?'], ['list', 'Lưu nháp', 'Event nào?']]} tones={['hook', 'hook', 'hook']} />],
    [4, (p) => (
      <g>
        <BcWin t={p.t} x={170} y={70} s={0.74} view="form" when="13:30" hiErr />
        <Au u={p.u} at={0.4} sc={0.4}><Badge x={170 + 0.74 * 600 + 6} y={80} n="camera" r={32} fill={C.primary} /></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={400} y={460} mid text="Chụp bằng chứng ở bước nào?" icon="camera" size={28} fill={C.soft} color={C.primary} /></Au>
      </g>
    )],
    [5, lap({ ...FORM, when: '14:30', hiField: true }, { text: 'Giờ tương lai · dừng ở bước xác thực', icon: 'flag', y: 530 })],
  ],
  /* 15 Chốt cách báo cáo */ [
    [0, say('qa', 'codex', ['Báo cáo giúp mình giờ trên', 'form, giờ tham chiếu và', 'kết quả trong cùng một dòng'], 'doc')],
    [2, say('qa', 'codex', ['Nếu thấy sai, cho mình', 'ảnh tại đúng bước đó'], 'camera')],
    [3, (p) => <OneRow {...p} photo />],
  ],
  /* 16 Codex mở môi trường QA */ [
    [0, (p) => (
      <g>
        <BcLap t={p.t} s={0.84} y={90} view="form" />
        <Chips u={p.u} y={505} items={[['layers', 'Build A'], ['clock', 'Giờ hiện tại'], ['person', 'Múi giờ QA']]} size={25} />
        <Au u={p.u} at={0.1} dy={-14}><Chip x={400} y={22} mid text="Browser Control" icon="laptop" size={28} fill={C.primary} color="#fff" /></Au>
      </g>
    )],
    [1, lap({ ...FORM, when: '13:30', hiField: true, press: 1 }, { text: 'Schedule for Later · 13:30', icon: 'cal', y: 522 }, 0.9, 80)],
  ],
  /* 17 Vùng báo lỗi trống */ [
    [0, lap({ ...FORM, when: '13:30', hiErr: true }, { text: 'Nhìn vùng ngay dưới ô giờ gửi', icon: 'eye' })],
    [1, lap({ ...FORM, when: '13:30', hiErr: true, ghost: true }, { text: 'Phải thấy thông báo lỗi', icon: 'bell' })],
    [3, lap({ ...FORM, when: '13:30', hiField: true }, { text: 'Ô giờ vẫn giữ 13:30', icon: 'clock' })],
    [4, lap({ ...FORM, when: '13:30', hiErr: true }, { text: 'Vùng báo lỗi trống', icon: 'x', fill: C.coralBg, color: C.coral })],
  ],
  /* 18 Ghi đúng điều quan sát */ [
    [0, say('codex', undefined, ['Ghi lại đúng điều', 'vừa quan sát được'], 'eye')],
    [1, (p) => <Alert {...p} icon="x" tone="bad" lines={['Form nhận 13:30', 'và không hiển thị lỗi', 'tại bước nhập']} />],
    [3, (p) => (
      <g>
        <BcLap t={p.t} s={0.9} y={80} view="form" when="13:30" hiBtn={1} />
        <Au u={p.u} at={0.3} sc={0.4}><g transform="translate(690 150)"><circle r={50} fill={C.coral} /><Ic n="stop" x={-30} y={-30} size={60} color="#fff" sw={2.8} /></g></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={400} y={510} mid text="Dừng ở đây, trước bước lên lịch" icon="flag" size={27} fill={C.hookKey} color={C.ink} /></Au>
      </g>
    )],
  ],
  /* 19 Hai case còn lại */ [
    [0, (p) => (
      <g>
        <BcLap t={p.t} view="form" when="14:30" hiField />
        <Au u={p.u} at={0.4} sc={0.4}><Badge x={700} y={130} n="check" r={36} /></Au>
        <Au u={p.u} at={0.3} dy={14}><Chip x={400} y={28} mid text="Form chấp nhận giờ tương lai" icon="check" size={28} fill={C.okBg} color={C.ok} /></Au>
      </g>
    )],
    [2, (p) => <PairBc {...p} l={{ view: 'form', hiBtn: 2, press: 2 }} r={{ view: 'list', newRow: true }} capL="Save as Draft" capR="Mở lại thấy Draft" mid="arrow" badge="check" />],
    [3, rep(-1)],
  ],
  /* 20 Kết quả theo build */ [
    [0, rep(-1, { still: false })],
    [1, rep(0)], [2, rep(1)], [3, rep(2)], [4, rep(3)], [5, rep(4)],
  ],
  /* 21 Dòng cần xem trước */ [
    [0, (p) => <RowDetail {...p} />],
    [2, rep(0, { evid: true })],
    [3, (p) => (
      <g>
        <Rep {...p} hi={0} still evid />
        <Au u={p.u} at={0.3} dy={14}><Chip x={400} y={528} mid text="Kết luận về bug đến sau khi QA kiểm tra" icon="search" size={25} fill={C.hookKey} color={C.ink} /></Au>
      </g>
    )],
  ],
  /* 22 Nháp Bug Report */ [
    [0, (p) => <BugDraft {...p} />],
    [1, (p) => <BugDraft {...p} full />],
    [2, note('QA xác minh', [['search', 'Chọn từng phát hiện'], ['shield', 'Điều kiện chạy'], ['doc', 'Đối chiếu yêu cầu']])],
  ],
  /* 23 QA xác minh */ [
    [0, (p) => (
      <g>
        <BcLap t={p.t} s={0.9} y={70} view="form" when="13:30" hiField />
        <Chips u={p.u} y={500} items={[['clock', 'Kiểm tra múi giờ'], ['edit', 'Nhập lại giờ đã qua']]} size={26} />
      </g>
    )],
    [1, (p) => <DupCheck {...p} />],
  ],
  /* 24 Build A thiếu thông báo */ [
    [0, (p) => (
      <g>
        <BcLap t={p.t} view="form" when="13:30" hiErr />
        <Au u={p.u} at={0.4} sc={0.5}><Stat x={300} y={22} k="Fail" size={30} /></Au>
      </g>
    )],
    [2, (p) => <Alert {...p} icon="x" tone="bad" lines={['Build A thiếu thông báo', 'xác thực ở bước nhập giờ']} />],
  ],
  /* 25 Lưu nháp là đúng */ [
    [0, say('qa', undefined, ['Form cho lưu bản nháp', 'khi chưa nhập ngày giờ?'], 'question')],
    [2, (p) => <PairBc {...p} l={{ view: 'form', when: '13:30', hiField: true }} r={{ view: 'form', hiField: true }} capL="Lên lịch" capR="Lưu nháp" mid="question" />],
    [3, (p) => <ReqDoc {...p} top="Quy tắc" title="Save as Draft" chip="Hai thao tác khác nhau" icon="swap" />],
    [4, (p) => <TwoRules {...p} />],
    [6, (p) => <Alert {...p} icon="check" tone="ok" lines={['Lưu nháp chưa có giờ gửi', 'Đúng theo quy tắc']} />],
  ],
  /* 26 Phản hồi cho dev */ [
    [0, (p) => <ChatCard {...p} v="out" />],
    [4, lap({ ...FORM, when: '13:30', hiErr: true }, { text: 'Dev bắt đầu từ đúng vị trí này', icon: 'pin' })],
  ],
  /* 27 Dev gửi bản sửa */ [
    [0, lap({ ...FORM, when: '13:30', hiErr: true }, { text: 'Build B · giờ đã qua so với giờ retest', icon: 'layers', fill: C.primary, color: '#fff' })],
    [1, (p) => (
      <g>
        <BcLap t={p.t} view="form" when="13:30" err hiErr />
        <Au u={p.u} at={0.3} sc={0.4}><Badge x={700} y={130} n="check" r={36} /></Au>
        <Au u={p.u} at={0.3} dy={14}><Chip x={400} y={28} mid text="Thông báo lỗi đã hiện đúng bước" icon="check" size={27} fill={C.okBg} color={C.ok} /></Au>
      </g>
    )],
    [2, (p) => <RegRows {...p} />],
    [3, (p) => <Rep {...p} ab still={false} />],
  ],
  /* 28 Build A và Build B */ [
    [0, (p) => <BuildVs {...p} />],
    [1, (p) => <BuildVs {...p} hi="A" />],
    [2, (p) => <BuildVs {...p} hi="B" />],
    [3, (p) => <RegRows {...p} />],
    [4, (p) => <BuildVs {...p} shots />],
  ],
  /* 29 Báo cáo trong ngày */ [
    [0, note('Báo cáo trong ngày', [['layers', 'Build đã kiểm tra'], ['list', 'Nhóm case đã chạy'], ['bug', 'Phát hiện đã xác minh'], ['clock', 'Mục còn chờ']])],
    [2, (p) => <Rep {...p} ab />],
    [3, (p) => <Archive {...p} />],
  ],
  /* 30 Lưu lại cho lần sau */ [
    [0, (p) => <TimelineAB {...p} show={0} />],
    [1, (p) => <TimelineAB {...p} show={1} />],
    [2, (p) => <TimelineAB {...p} show={2} />],
    [3, wb(HEAD, [['Giờ đã qua', 'Thông báo tại trường', 'ok'], ['Giờ tương lai', 'Form chấp nhận', 'ok'], ['Sát giờ hiện tại', 'Chờ BA trả lời', 'wait']], 0)],
    [4, say('qa', 'ba', ['Đúng phút hiện tại', 'vẫn dành cho BA'], 'clock')],
    [5, wb(HEAD, [['Giờ đã qua', 'Thông báo tại trường', 'ok'], ['Giờ tương lai', 'Form chấp nhận', 'ok'], ['Sát giờ hiện tại', 'Kỳ vọng từ BA', 'ok']], 2, true)],
    [6, (p) => <Loop {...p} />],
  ],
  /* 31 Quay lại 14 giờ */ [
    [0, (p) => <ChatCard {...p} v="in" s={0.9} y={40} />],
    [1, note('Phản hồi lúc 15:30', [['pin', 'Đúng chỗ cần sửa'], ['camera', 'Gửi kèm ảnh'], ['doc', 'Nói rõ phạm vi']], true)],
    [2, (p) => <TimelineAB {...p} show={3} />],
  ],
  /* 32 Nếu tài liệu chưa rõ? */ [
    [0, (p) => <CaseCard {...p} {...CASES.past} />],
    [1, (p) => <Alert {...p} icon="question" tone="warn" lines={['Tài liệu chưa nói rõ', 'hành vi cần kiểm?']} />],
  ],
  /* 33 Bấm Make a Copy */ [
    [0, lap({ view: 'list' }, { text: 'Vẫn ở Broadcast Event', icon: 'bell', fill: C.primary, color: '#fff' })],
    [1, (p) => <ReqDoc {...p} chip="Copy a Broadcast" icon="layers" />],
    [2, lap({ view: 'list', hi: 0, menu: true, menuHi: 1 }, { text: 'Quick Actions › Make a Copy', icon: 'list', y: 24 }, 1, 96)],
    [4, (p) => <TwoPaths {...p} />],
  ],
  /* 34 Khoảng trống sau cú bấm */ [
    [0, (p) => <ReqDoc {...p} chip="Chỉ nêu tên thao tác" icon="question" />],
    [1, (p) => <TwoPaths {...p} />],
    [3, lap({ view: 'list', hi: 0 }, { text: 'Dữ liệu đã đổi thế nào?', icon: 'question' })],
  ],
  /* 35 Khi yêu cầu thay đổi */ [
    [0, (p) => <Cards3 {...p} items={[['check', 'Còn dùng'], ['edit', 'Cần cập nhật'], ['question', 'Chưa ai kiểm']]} tones={['ok', 'warn', 'info']} />],
    [1, chain([['doc', 'Yêu cầu'], ['spark', 'AI hỗ trợ'], ['list', 'Test case']])],
  ],
  /* 36 Chuẩn bị cho AI */ [
    [0, (p) => <GptRule {...p} />],
    [1, (p) => <GptRule {...p} full />],
  ],
  /* 37 AI đối chiếu hai nguồn */ [
    [0, (p) => <Cards3 {...p} items={[['check', 'Giữ'], ['edit', 'Cập nhật'], ['flag', 'Còn thiếu']]} tones={['ok', 'warn', 'hook']} />],
    [1, wb(['Expected Result', 'Căn cứ'], [['Kết quả 1', 'Yêu cầu', 'ok'], ['Kết quả 2', 'Quy tắc liên quan', 'ok'], ['Kết quả 3', 'Quy tắc liên quan', 'ok']])],
  ],
  /* 38 Phần còn thiếu */ [
    [0, wb(HEAD, [['Make a Copy', 'Form chỉnh sửa mở', 'ok']])],
    [1, wb(HEAD, [['Make a Copy', 'Form chỉnh sửa mở', 'ok'], ['Make a Copy', 'Danh sách có Draft mới?', 'gap'], ['Make a Copy', 'Draft có ID riêng?', 'gap']], -1, true)],
    [2, lap({ view: 'list', hi: 0 }, { text: 'Danh sách có thêm Draft chưa?', icon: 'question' })],
    [3, lap({ view: 'list', newRow: true }, { text: 'Bản đó có ID riêng không?', icon: 'question' })],
    [4, wb(['Điểm kiểm tra', 'Trạng thái'], [['Form mở', 'Giữ trong bản nháp', 'ok'], ['Tạo bản ghi', 'Chờ BA xác nhận', 'wait']])],
  ],
  /* 39 AI soạn trước các bước */ [
    [0, (p) => <AiHelps {...p} />],
    [1, chain([['pin', 'Event mẫu'], ['link', 'ID gốc'], ['list', 'Quick Actions'], ['play', 'Make a Copy']])],
    [2, (p) => (
      <g>
        <BcLap t={p.t} s={0.9} y={80} view="form" {...DRAFT_FORM} hiBtn={2} />
        <Au u={p.u} at={0.3} sc={0.4}><g transform="translate(690 150)"><circle r={50} fill={C.coral} /><Ic n="stop" x={-30} y={-30} size={60} color="#fff" sw={2.8} /></g></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={400} y={510} mid text="Dừng trước Save as Draft" icon="flag" size={28} fill={C.hookKey} color={C.ink} /></Au>
      </g>
    )],
  ],
  /* 40 Kết quả mong đợi */ [
    [0, say('ai', undefined, ['Đối chiếu các quy tắc', 'liên quan'], 'search')],
    [1, note('Lần chạy trước', [['clock', 'Ghi nhận ban đầu'], ['pin', 'Chỉ chỗ cần kiểm']])],
    [2, (p) => <Alert {...p} icon="lock" tone="warn" lines={['Kỳ vọng phải dựa trên', 'yêu cầu đã xác nhận']} />],
  ],
  /* 41 Câu hỏi gửi BA */ [
    [0, say('qa', 'ba', ['Gửi BA một câu hỏi', 'đủ cụ thể'], 'chat')],
    [1, say('qa', 'ba', ['Bấm Make a Copy một lần,', 'chưa Save as Draft: đã có', 'bản sao ID riêng chưa?'], 'question')],
    [2, say('qa', 'ba', ['Nếu đã tạo: trạng thái gì?', 'Form nào phải mở?'], 'question')],
  ],
  /* 42 BA xác nhận (minh họa) */ [
    [0, (p) => (
      <g>
        <Au u={p.u} at={0.02} dy={-14}><Chip x={400} y={60} mid text="Xác nhận minh họa" icon="users" size={30} fill={C.hookKey} color={C.ink} /></Au>
        <Chain u={p.u} t={p.t} y={300} items={[['play', 'Make a Copy'], ['list', 'Draft + ID riêng'], ['doc', 'Form Details']]} />
      </g>
    )],
    [1, lap({ view: 'list', hi: 0 }, { text: 'Bản gốc giữ nguyên', icon: 'lock', fill: C.okBg, color: C.ok })],
    [2, note('QA lưu lại', [['chat', 'Câu trả lời'], ['link', 'Nguồn xác nhận']], true)],
    [3, (p) => <Alert {...p} icon="question" tone="info" lines={['Trường nào được sao chép?', 'Ghi riêng nếu chưa rõ']} />],
  ],
  /* 43 Cập nhật Expected Result */ [
    [0, note('Expected Result', [['doc', 'Form Details mở'], ['list', 'Có Draft mới']])],
    [1, lap({ ...DRAFT_FORM, hiBtn: 2 }, { text: 'Form Details của bản sao', icon: 'doc' })],
    [2, (p) => <PairBc {...p} l={{ ...DRAFT_FORM, hiBtn: 2 }} r={{ view: 'list', newRow: true }} capL="Tab 1 · Form Details" capR="Tab 2 · Danh sách" mid="eye" />],
    [3, (p) => <PairBc {...p} l={{ ...DRAFT_FORM, hiBtn: 2 }} r={{ view: 'list', newRow: true }} capL="Tab 1 · Form Details" capR="Tải lại danh sách" mid="loop" badge="check" />],
    [4, chain([['eye', 'Form mở đúng'], ['db', 'Bản ghi thật']])],
  ],
  /* 44 Đối chiếu bằng ID */ [
    [0, (p) => <PairBc {...p} l={{ view: 'list' }} r={{ view: 'list', newRow: true }} capL="Danh sách trước" capR="Danh sách sau" mid="arrow" />],
    [1, (p) => <SameTitle {...p} />],
    [2, (p) => (
      <g>
        <BcWin t={p.t} x={170} y={60} s={0.74} view="form" {...DRAFT_FORM} hiBtn={2} />
        <Au u={p.u} at={0.4} sc={0.4}><Badge x={170 + 0.74 * 600 + 6} y={70} n="camera" r={32} fill={C.primary} /></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={400} y={470} mid text="Bản Draft mới · chưa bấm lưu" icon="eye" size={28} fill={C.soft} color={C.primary} /></Au>
      </g>
    )],
  ],
  /* 45 Kiểm tra bản gốc */ [
    [0, (p) => <CaseCard {...p} {...CASES.copyOrig} />],
    [1, (p) => <PairBc {...p} l={{ view: 'form', status: 'Sent', fid: '1042' }} r={{ view: 'form', status: 'Sent', fid: '1042' }} capL="Trước khi sao chép" capR="Sau khi sao chép" mid="check" />],
    [2, (p) => <Alert {...p} icon="swap" tone="bad" lines={['Tạo được Draft mới', 'nhưng bản gốc bị đổi']} />],
  ],
  /* 46 Hai case riêng */ [
    [0, (p) => <Cards3 {...p} n={2} items={[['clock', 'Thời điểm tạo', 'Case đầu'], ['lock', 'Dữ liệu bản gốc', 'Case sau']]} tones={['info', 'ok']} />],
    [3, chain([['list', 'Event mẫu'], ['play', 'Case 1'], ['loop', 'Event mẫu mới'], ['play', 'Case 2']])],
  ],
  /* 47 Bàn giao cho automation */ [
    [0, (p) => <Handover {...p} />],
    [1, note('Người nhận cần biết', [['pin', 'Bấm ở event nào'], ['flag', 'Dừng ở đâu'], ['link', 'Dùng ID nào']])],
  ],
  /* 48 Khi Actual lệch Expected */ [
    [0, (p) => <PairBc {...p} l={{ ...DRAFT_FORM }} r={{ view: 'list' }} capL="Form mở đúng" capR="Chưa có Draft" mid="question" />],
    [2, (p) => <ExpAct {...p} />],
    [4, (p) => <PairBc {...p} l={{ view: 'list' }} r={{ view: 'list', newRow: true }} capL="Trước khi lưu" capR="Sau khi lưu" mid="camera" />],
  ],
  /* 49 AI soạn, BA xác nhận */ [
    [0, (p) => <AiHelps {...p} />],
    [1, chain([['spark', 'AI chỉ chỗ thiếu'], ['users', 'BA xác nhận'], ['list', 'QA viết case']])],
  ],
  /* 50 Từ yêu cầu đến bằng chứng */ [
    [0, (p) => <Close2 {...p} />],
    [1, chain([['doc', 'Yêu cầu'], ['list', 'Expected'], ['eye', 'Actual'], ['flag', 'Kết luận QA']])],
    [2, (p) => <Loop {...p} />],
  ],
];
