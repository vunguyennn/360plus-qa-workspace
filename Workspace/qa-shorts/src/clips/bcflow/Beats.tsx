import React from 'react';
import { C, Ic, Folder, Sheet } from '../smartphone/art';
import { HP, Au, Chip, Note, Chain, Win, GptApp } from '../smartphone/web';
import { BcLap, BcWin, BcProps, BcRow, ROWS, Who2, Codex } from '../bcevent/Bc';
import { Chips, Say, Wb, CaseCard, Alert, PairBc, SheetBot, TwoClocks, DupCheck, Loop, ClockForm, Handover, AiHelps, GptRule } from '../bcevent/Bc2';
import {
  StatusFlow, StatusChain, StatusCards, CancelTimeline, Chat, DocRow, Big, PriBars, Cols, CaseLink, Queue, Split, Br, ClockRun, HistoryPanel, HistoryPair,
  ResultFile, Totals, ProgressRun, ReportRows, FailRow, FailMark, BugCard, TestRun, PwFlow, ChannelForm, Clash, PromptBox, FileHand, KnowFolder, Branch,
  CompleteDlg, StName, StepState,
} from './Flow';

// [first sentence of the beat, drawing, optional frame offset after that sentence starts]
export type BeatDef = [number, (p: HP) => React.ReactNode, number?];

const rowsWith = (s: BcRow['s'], id = '1058', t = 'Event mẫu 1'): BcRow[] => [{ t, s, id, hl: true }, ...ROWS.slice(1)];
const R4: BcRow[] = [
  { t: 'Event mẫu', s: 'Draft', id: '1058', hl: true },
  { t: 'Kiểm tra hệ thống', s: 'Scheduled', id: '1038' },
  { t: 'Thông báo bảo trì', s: 'Active', id: '1031' },
  { t: 'Họp toàn công ty', s: 'Completed', id: '1027' },
];
const TWO: BcRow[] = [{ t: 'Event mẫu 1', s: 'Draft', id: '1058', hl: true }, { t: 'Event mẫu 2', s: 'Draft', id: '1059', hl: true }, ROWS[1], ROWS[3]];
const FORM = { view: 'form' as const };

const lap = (props: BcProps, chip?: { text: string; icon?: string; y?: number; fill?: string; color?: string; at?: number }, s = 1, y = 100) => (p: HP) => (
  <g>
    <BcLap t={p.t} s={s} y={y} {...props} />
    {chip && <Au u={p.u} at={chip.at ?? 0.35} dy={14}><Chip x={400} y={chip.y ?? 28} mid text={chip.text} icon={chip.icon} size={28} fill={chip.fill ?? C.hookKey} color={chip.color ?? C.ink} /></Au>}
  </g>
);
const note = (title: string, rows: [string, string, string?][], ok?: boolean, wide?: boolean) => (p: HP) => <g><Note u={p.u} title={title} rows={rows} ok={ok} {...(wide ? { x: 80, w: 640 } : {})} /></g>;
const chain = (items: [string, string][], size?: number) => (p: HP) => <Chain u={p.u} t={p.t} items={items} size={size} />;
const say = (w: 'qa' | 'dev' | 'ba' | 'codex' | 'ai', l: 'qa' | 'dev' | 'ba' | 'codex' | 'ai' | undefined, lines: string[], icon?: string) => (p: HP) => <Say {...p} w={w} l={l} lines={lines} icon={icon} />;
const flow = (stage: number, lit: StName | null, extra?: (p: HP) => React.ReactNode) => (p: HP) => <StatusFlow {...p} stage={stage} lit={lit}>{extra?.(p)}</StatusFlow>;
const chat = (from: 'dev' | 'qa', lines: string[], chip?: [string, string, string?], photo?: boolean) => (p: HP) => <Chat {...p} from={from} lines={lines} chip={chip} photo={photo} />;

const TC = 'TC-BE-017';
type Step = [StepState, string];
const split = (steps: Step[], app: BcProps | null, opt: { badge?: [string, StName | 'Fail' | 'Pass']; build?: string; label?: string; right?: (p: HP) => React.ReactNode } = {}) => (p: HP) => (
  <Split {...p} code={TC} steps={steps} badge={opt.badge} build={opt.build} right={opt.right ? opt.right(p) : <Br t={p.t} app={app ?? { view: 'list' }} label={opt.label} />} />
);
const DRAFT_FORM: BcProps = { ...FORM, status: 'Draft', fid: '1058' };

export const BEATS: BeatDef[][] = [
  /* 0 Tin nhắn lúc 14 giờ */ [
    [0, chat('dev', ['Đúng 14 giờ,', 'dev nhắn cho QA.'])],
    [1, chat('dev', ['“Build mới lên rồi.”'])],
    [2, chat('dev', ['Phần lên lịch và', 'chuyển trạng thái', 'vừa thay đổi.'])],
    [3, chat('dev', ['Phần lên lịch và', 'chuyển trạng thái', 'vừa thay đổi.'], ['Hạn phản hồi 15:30', 'flag'])],
  ],
  /* 1 Giao task cho Codex */ [
    [0, say('qa', 'codex', ['Gửi task và tài liệu', 'cho Codex'], 'doc')],
    [1, chain([['doc', 'Đọc yêu cầu'], ['list', 'Tạo test case'], ['laptop', 'Chạy trình duyệt'], ['chart', 'Mở báo cáo']], 21)],
  ],
  /* 2 Gửi tài liệu cho Codex */ [
    [0, (p) => <DocRow {...p} items={[['doc', 'Task'], ['check', 'Tiêu chí'], ['layers', 'Figma'], ['shield', 'Quy tắc'], ['laptop', 'Build']]} />],
    [1, (p) => <SheetBot {...p} />],
  ],
  /* 3 Draft rồi Scheduled */ [
    [0, lap({ view: 'list', rows: R4 }, { text: 'Broadcast Event đổi trạng thái', icon: 'list' })],
    [1, flow(0, 'Draft')],
    [2, flow(1, 'Scheduled')],
  ],
  /* 4 Active rồi Completed */ [
    [0, flow(2, 'Active')],
    [1, flow(3, 'Active')],
    [2, flow(4, 'Completed')],
  ],
  /* 5 Hủy trước giờ gửi */ [
    [0, flow(5, 'Canceled')],
    [1, flow(5, 'Canceled', (p) => (
      <g>
        <Au u={p.u} at={0.2} dy={14}><Chip x={140} y={452} mid text="Qua giờ gửi cũ" icon="clock" size={20} fill={C.warnBg} color={C.warn} /></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={140} y={510} mid text="Vẫn Canceled" icon="check" size={20} fill={C.okBg} color={C.ok} /></Au>
      </g>
    ))],
  ],
  /* 6 Chờ BA: 14:00:20 */ [
    [0, say('codex', undefined, ['Có một điểm', 'cần làm rõ'], 'question')],
    [1, (p) => (
      <g>
        <ClockForm {...p} h={14} m={0} sec={20} when="14:00" label="Đồng hồ 14:00:20" />
        {(p.pz ?? 0) > 0.35 && <Au u={1} at={0}><Chip x={400} y={470} mid text="Chờ BA" icon="clock" size={30} fill={C.soft} color={C.primary} /></Au>}
      </g>
    )],
  ],
  /* 7 Câu hỏi cho BA */ [
    [0, say('qa', 'ba', ['Ghi câu hỏi', 'để BA xác nhận'], 'chat')],
    [1, (p) => <Big {...p} n="120" label="case trong lượt chạy" sub="Kỳ vọng đã rõ" />],
  ],
  /* 8 Đối chiếu bộ case cũ */ [
    [0, (p) => <SheetBot {...p} />],
    [1, (p) => <StatusCards {...p} hi={0} />],
    [2, (p) => <StatusCards {...p} hi={1} />],
    [3, (p) => <StatusCards {...p} hi={2} />],
    [4, (p) => <StatusCards {...p} hi={3} />],
  ],
  /* 9 Bước còn thiếu */ [
    [0, (p) => <Alert {...p} icon="question" tone="warn" lines={['Có một chỗ', 'dễ bỏ sót']} />],
    [1, (p) => <CancelTimeline {...p} stage={1} />],
    [2, (p) => <CancelTimeline {...p} stage={2} />],
    [3, (p) => <CancelTimeline {...p} stage={3} />],
  ],
  /* 10 Ngày giờ và múi giờ */ [[0, (p) => <TwoClocks {...p} />]],
  /* 11 Viết case theo template */ [
    [0, say('codex', undefined, ['Template của', 'QA Team'], 'book')],
    [1, (p) => <Cols {...p} labels={['Mã case', 'Độ ưu tiên', 'Điều kiện chạy', 'Dữ liệu', 'Các bước', 'Kết quả mong đợi', 'Nguồn kỳ vọng']} />],
  ],
  /* 12 120 case, bốn nhóm */ [
    [0, (p) => <Big {...p} n="120" label="test case" sub="Ví dụ minh họa" />],
    [1, (p) => <PriBars {...p} upTo={0} />],
    [2, (p) => <PriBars {...p} upTo={1} />],
    [3, (p) => <PriBars {...p} upTo={2} />],
    [4, (p) => <PriBars {...p} upTo={3} />],
  ],
  /* 13 Hai case tiêu biểu */ [
    [0, (p) => <CaseCard {...p} title="Case · hủy lịch" tag="Critical" rows={[['clock', 'Đầu vào', ['Event Scheduled, hủy', 'trước 14:30']], ['eye', 'Mong đợi', ['Qua 14:30 vẫn Canceled,', 'không có Event Sent']], ['link', 'Nguồn', ['Yêu cầu: giữ Canceled']]]} />],
    [1, (p) => <StatusChain {...p} upTo={0} />],
    [1, (p) => <StatusChain {...p} upTo={1} />, 45],
    [1, (p) => <StatusChain {...p} upTo={2} />, 90],
    [1, (p) => <StatusChain {...p} upTo={3} checks />, 135],
  ],
  /* 14 QA xem lại */ [
    [0, note('Rà soát workbook', [['target', 'Phạm vi'], ['db', 'Dữ liệu'], ['flag', 'Mức ưu tiên'], ['eye', 'Kết quả mong đợi']])],
    [1, note('Xác nhận cho demo', [['laptop', 'Môi trường'], ['person', 'Tài khoản'], ['clock', 'Múi giờ'], ['bell', 'Phạm vi thông báo']], true)],
  ],
  /* 15 Thứ tự chạy */ [
    [0, (p) => <Queue {...p} />],
    [1, (p) => <CaseLink {...p} />],
  ],
  /* 16 Codex mở 360 Plus */ [
    [0, split([['now', 'Mở 360 Plus'], ['todo', 'Ghi build · múi giờ'], ['todo', 'Mở Broadcast Events'], ['todo', 'Hai event mẫu']], { view: 'list' })],
    [1, split([['done', 'Mở 360 Plus'], ['now', 'Ghi build · múi giờ'], ['now', 'Mở Broadcast Events'], ['todo', 'Hai event mẫu']], { view: 'list' }, { build: 'Build · múi giờ' })],
    [2, split([['done', 'Mở 360 Plus'], ['done', 'Ghi build · múi giờ'], ['done', 'Mở Broadcast Events'], ['now', 'Hai event · 14:30']], null, {
      build: 'Build · múi giờ',
      right: (p) => (
        <g>
          <Br t={p.t} app={{ view: 'list', rows: TWO, hi: -1 }} />
          <Au u={p.u} at={0.4} dy={14}><Chip x={572} y={450} mid text="Cùng mốc gửi 14:30" icon="clock" size={26} fill={C.hookKey} color={C.ink} /></Au>
        </g>
      ),
    })],
  ],
  /* 17 Event 1: Save as Draft */ [
    [0, split([['done', 'Mở event mẫu 1'], ['now', 'Bấm Save as Draft'], ['todo', 'Mở lại đúng ID'], ['todo', 'Kiểm tra nhãn']], { ...FORM, title: 'Event mẫu 1', hiBtn: 2, press: 2 })],
    [1, split([['done', 'Mở event mẫu 1'], ['done', 'Bấm Save as Draft'], ['done', 'Mở lại đúng ID'], ['now', 'Kiểm tra nhãn']], { view: 'list', rows: rowsWith('Draft'), hi: -1 }, { badge: ['Draft', 'Draft'] })],
  ],
  /* 18 Đặt lịch 14:30 */ [
    [0, split([['done', 'Save as Draft'], ['now', 'Đặt lịch 14:30'], ['todo', 'Review · xác nhận'], ['todo', 'Nhãn Scheduled']], { ...FORM, title: 'Event mẫu 1', when: '14:30', hiField: true, press: 1 }, { badge: ['Scheduled', 'Scheduled'] })],
    [1, (p) => <ClockRun {...p} from={24} to={33} chip={['Sau giờ gửi · mở lại event', 'search']} />],
    [2, split([['done', 'Đặt lịch 14:30'], ['done', 'Review · xác nhận'], ['done', 'Mở lại sau giờ gửi'], ['now', 'Nhãn Active']], { view: 'list', rows: rowsWith('Active'), hi: -1 }, { badge: ['Active', 'Active'] })],
  ],
  /* 19 Complete Broadcast */ [
    [0, split([['done', 'Mở Details'], ['now', 'Complete Broadcast'], ['now', 'No Follow-up'], ['todo', 'Kiểm tra hai chỗ']], null, { right: (p) => <CompleteDlg {...p} /> })],
    [1, split([['done', 'Complete Broadcast'], ['done', 'No Follow-up'], ['now', 'Danh sách: Completed'], ['now', 'Dòng Event Completed']], null, {
      badge: ['Completed', 'Completed'],
      right: (p) => <HistoryPanel {...p} x={344} w={452} y={60} compact rows={[{ label: 'Event Sent', time: '14:30', tone: 'info' }, { label: 'Event Completed', time: '14:42', tone: 'ok', hl: true }]} />,
    })],
  ],
  /* 20 Event 2: hủy trước 14:30 */ [
    [0, split([['done', 'Event mẫu 2 · Scheduled'], ['now', 'Quick Actions'], ['now', 'Cancel Event'], ['todo', 'Nhãn Canceled']], { view: 'list', rows: rowsWith('Scheduled', '1059', 'Event mẫu 2'), hi: 0, menu: true, menuHi: 2 })],
    [1, split([['done', 'Quick Actions'], ['done', 'Cancel Event'], ['done', 'Trước 14:30'], ['now', 'Nhãn Canceled']], { view: 'list', rows: rowsWith('Canceled', '1059', 'Event mẫu 2'), hi: -1 }, { badge: ['Canceled', 'Canceled'] })],
  ],
  /* 21 Qua giờ gửi cũ */ [
    [0, (p) => <ClockRun {...p} from={26} to={36} chip={['Mở lại cùng ID 1059', 'search']} />],
    [1, split([['done', 'Qua giờ gửi cũ'], ['now', 'Mở lại cùng ID'], ['todo', 'Phải còn Canceled'], ['todo', 'History: không gửi mới']], { view: 'list', rows: rowsWith('Canceled', '1059', 'Event mẫu 2'), hi: -1 }, { badge: ['Phải còn Canceled', 'Canceled'] })],
    [2, (p) => <HistoryPanel {...p} id="1059" rows={[{ label: 'Event Canceled', time: '14:25', tone: 'info', hl: true }, { label: 'Không được có Event Sent', time: '', tone: 'bad', ghost: true }]} />],
  ],
  /* 22 Kết quả minh họa */ [
    [0, (p) => <Alert {...p} icon="flag" tone="hook" lines={['Kết quả minh họa', 'của bản build cũ']} />],
    [1, split([['done', 'Qua giờ gửi cũ'], ['now', 'Đọc danh sách'], ['todo', 'Đọc History'], ['todo', 'Đánh dấu kết quả']], { view: 'list', rows: rowsWith('Active', '1059', 'Event mẫu 2'), hi: -1 }, { badge: ['Active', 'Active'] })],
    [2, (p) => <HistoryPanel {...p} id="1059" title="History · minh họa" rows={[{ label: 'Event Canceled', time: '14:25', tone: 'info' }, { label: 'Event Sent', time: '14:31', tone: 'bad', hl: true }]} />],
  ],
  /* 23 Fail và bằng chứng */ [
    [0, (p) => <FailMark {...p} />],
    [1, (p) => <ProgressRun {...p} />],
  ],
  /* 24 Report 120 case */ [
    [0, (p) => <ResultFile {...p} />],
    [1, (p) => <Big {...p} n="120" label="case đã chạy" sub="120/120" />],
    [2, (p) => <Totals {...p} groups />],
  ],
  /* 25 Mở từng dòng */ [
    [0, (p) => <FailRow {...p} />],
    [1, (p) => <ReportRows {...p} hi={2} rows={[['Hủy lịch cũ', 'Fail', 'Expected ≠ Actual · có ảnh'], ['Complete → Completed', 'Pass', 'Khớp kỳ vọng'], ['Case cần điều kiện riêng', 'Blocked', 'Lý do ghi ngay ở dòng'], ['Case chưa chạy', 'Not Tested', 'Trạng thái và lý do']]} />],
  ],
  /* 26 QA xem case Critical */ [
    [0, (p) => <ReportRows {...p} filter="Critical" hi={0} rows={[['Hủy lịch cũ', 'Fail'], ['Cancel Active', 'Pass'], ['Send Now → Active', 'Pass']]} />],
    [1, (p) => <FailRow {...p} hiField={[2, 3, 4, 5]} />],
    [2, (p) => <HistoryPanel {...p} rows={[{ label: 'Event Canceled', time: '14:25', tone: 'info', hl: true }, { label: 'Event Sent', time: '14:31', tone: 'bad', hl: true }]} />],
  ],
  /* 27 QA chạy lại */ [
    [0, lap({ view: 'list', rows: rowsWith('Canceled', '1058', 'Dữ liệu mẫu') }, { text: 'QA chạy lại · dữ liệu mẫu', icon: 'loop' })],
    [1, (p) => (
      <g>
        <HistoryPanel {...p} y={40} rows={[{ label: 'Event Canceled', time: '14:25', tone: 'info' }, { label: 'Event Sent', time: '14:31', tone: 'bad', hl: true }]} />
        <Au u={p.u} at={0.6} dy={14}><Chip x={400} y={430} mid text="QA xác nhận · vẫn bị gửi" icon="check" size={29} fill={C.coralBg} color={C.coral} /></Au>
      </g>
    )],
  ],
  /* 28 Nháp bug */ [
    [0, (p) => <BugCard {...p} />],
    [1, (p) => <DupCheck {...p} />],
  ],
  /* 29 Retest build đã sửa */ [
    [0, split([['done', 'Mở event Scheduled'], ['now', 'Hủy event'], ['todo', 'Qua giờ gửi cũ'], ['todo', 'Kiểm tra History']], { view: 'list', rows: rowsWith('Scheduled', '1060', 'Event mẫu 3'), hi: 0, menu: true, menuHi: 2 }, { build: 'Build đã sửa' })],
    [1, (p) => <ClockRun {...p} from={26} to={36} chip={['Vẫn Canceled', 'check', 'ok']} />],
    [2, (p) => <HistoryPanel {...p} id="1060" rows={[{ label: 'Event Canceled', time: '14:25', tone: 'ok', hl: true }, { label: 'Không có Event Sent', time: '', tone: 'ok', ghost: true }]} />],
  ],
  /* 30 Regression: lịch hợp lệ */ [
    [0, (p) => <StatusChain {...p} upTo={1} id="1061" />],
    [1, (p) => <StatusChain {...p} upTo={2} id="1061" />],
    [1, (p) => <StatusChain {...p} upTo={3} id="1061" checks />, 95],
  ],
  /* 31 So hai build */ [[0, (p) => <HistoryPair {...p} shots />]],
  /* 32 Kiểm tra nhanh bằng Codex */ [
    [0, (p) => (
      <g>
        <BcLap t={p.t} s={0.82} y={120} view="list" rows={R4} />
        <Codex x={700} y={70} s={0.5} t={p.t} u={p.u} at={0.1} talk />
        <Au u={p.u} at={0.2} dy={14}><Chip x={280} y={30} mid text="Codex điều khiển trình duyệt" icon="laptop" size={27} fill={C.primary} color="#fff" /></Au>
      </g>
    )],
    [0, (p) => (
      <g>
        <BcLap t={p.t} s={0.7} y={150} view="form" when="14:30" hiField />
        <Chips u={p.u} y={30} size={25} items={[['flag', 'Luồng ưu tiên'], ['eye', 'Giao diện'], ['person', 'Trải nghiệm']]} />
      </g>
    ), 125],
    [0, (p) => (
      <g>
        <BcLap t={p.t} s={0.82} y={100} view="list" rows={rowsWith('Canceled')} hi={0} />
        <Au u={p.u} at={0.3} sc={0.4}><Ic n="camera" x={640} y={96} size={52} color={C.primary} sw={2.8} /></Au>
        <Au u={p.u} at={0.5} dy={14}><Chip x={400} y={510} mid text="Ghi bằng chứng ở bước cần xem kỹ" icon="camera" size={27} fill={C.hookKey} color={C.ink} /></Au>
      </g>
    ), 255],
  ],
  /* 33 140 case sang Playwright */ [
    [0, (p) => <PwFlow {...p} stage={0} />],
    [0, (p) => <PwFlow {...p} stage={1} />, 85],
    [0, (p) => <PwFlow {...p} stage={2} />, 170],
    [1, (p) => <TestRun {...p} />],
  ],
  /* 34 Gửi cho dev */ [[0, chat('qa', ['Build mới: kết quả', 'đã xác minh.', 'Kèm ảnh đúng bước.'], ['Gửi cho dev', 'mail'], true)]],
  /* 35 Lưu vào knowledge */ [
    [0, (p) => <KnowFolder {...p} />],
    [1, (p) => <Loop {...p} />],
  ],
  /* 36 Vì sao Codex chạy được? */ [
    [0, (p) => <CaseCard {...p} title="Case đủ thông tin" rows={[['list', 'Các bước', ['Hủy event, chờ qua 14:30']], ['eye', 'Kết quả đúng', ['Còn Canceled,', 'không có Event Sent']]]} />],
    [0, chain([['eye', 'Biết kiểm tra gì'], ['check', 'Biết kết quả đúng'], ['play', 'Chạy từng case']]), 110],
  ],
  /* 37 Nếu chỉ ghi tên nút? */ [
    [0, lap({ view: 'list', rows: rowsWith('Sent' as BcRow['s'], '1042', 'Diễn tập ca sáng'), hi: 0, menu: true, menuHi: 1 }, { text: 'Yêu cầu chỉ ghi: Make a Copy', icon: 'list', y: 24 }, 1, 96)],
    [0, (p) => <Alert {...p} icon="question" tone="warn" lines={['Bấm xong thì', 'chuyện gì xảy ra?']} />, 100],
  ],
  /* 38 Quay lại bước viết case */ [
    [0, (p) => (
      <g>
        <Au u={p.u} at={0.05} dx={-30}><Sheet x={90} y={110} w={300} h={260} cols={3} rows={5} ticks={[0, 1, 2, 3]} /></Au>
        <Au u={p.u} at={0.2} dx={30}><Codex x={600} y={230} s={1.0} t={p.t} u={p.u} at={0.2} /></Au>
        <Au u={p.u} at={0.45} dy={14}><Chip x={400} y={440} mid text="Workbook để chạy test" icon="list" size={28} fill={C.soft} color={C.primary} /></Au>
      </g>
    )],
    [1, chain([['list', 'Workbook'], ['loop', 'Quay lại'], ['person', 'QA chuẩn bị']])],
  ],
  /* 39 Project trong ChatGPT */ [
    [0, (p) => <GptRule {...p} />],
    [1, note('Project cài sẵn', [['book', 'Quy tắc viết test case'], ['list', 'Mẫu workbook của team']], true, true)],
  ],
  /* 40 Đính kèm Spec Pack */ [
    [0, (p) => (
      <g>
        <Au u={p.u} at={0.03} dx={-30}><Folder x={50} y={150} w={230} h={170} label="Spec Pack" /></Au>
        <Au u={p.u} at={0.35}><path d="M300 235 H358" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /></Au>
        <Au u={p.u} at={0.3} dx={30}><Win x={380} y={120} s={0.6} label="ChatGPT"><GptApp hi={1} inProject /></Win></Au>
      </g>
    )],
    [1, (p) => <DocRow {...p} to="ai" items={[['doc', 'Requirement'], ['shield', 'Business logic'], ['layers', 'Figma đã duyệt']]} />],
    [2, lap({ view: 'list' }, { text: 'Ví dụ: Broadcast Event', icon: 'bell', fill: C.primary, color: '#fff' })],
  ],
  /* 41 Một câu lệnh */ [
    [0, say('qa', undefined, ['Chỉ cần nhập', 'một câu'], 'chat')],
    [1, (p) => <PromptBox {...p} text="Viết test case cho Broadcast Event." sent={(p.pz ?? 0) > 0.6} />],
  ],
  /* 42 AI viết workbook */ [
    [0, (p) => <AiHelps {...p} />],
    [1, (p) => <Cols {...p} title="Một dòng trong workbook" labels={['Mã case', 'Dữ liệu', 'Các bước', 'Kết quả mong đợi', 'Nguồn kỳ vọng']} />],
  ],
  /* 43 Trả workbook cho QA */ [
    [0, (p) => <FileHand {...p} />],
    [1, (p) => <FileHand {...p} question still />],
  ],
  /* 44 Trường hợp 1: tài liệu rõ */ [
    [0, (p) => <ChannelForm {...p} on={[false, false, false, false]} />],
    [1, (p) => <ChannelForm {...p} on={[false, false, false, false]} warn still />],
    [1, (p) => <ChannelForm {...p} on={[false, false, false, false]} warn nextLocked still warnStill />, 80],
    [1, (p) => <ChannelForm {...p} on={[false, false, false, false]} warn nextLocked blocked still warnStill />, 160],
  ],
  /* 45 Bật lại một kênh */ [
    [0, (p) => <Wb {...p} head={['Điểm kiểm tra', 'Kỳ vọng']} rows={[['Cảnh báo', 'Hiện cảnh báo kênh', 'ok'], ['Nút Next', 'Bị khóa', 'ok'], ['Bước hiện tại', 'Giữ ở Details', 'ok']]} />],
    [1, (p) => <ChannelForm {...p} on={[true, false, false, false]} warn nextLocked fresh={0} />],
    [2, (p) => <ChannelForm {...p} on={[true, false, false, false]} still />],
  ],
  /* 46 QA dùng workbook */ [
    [0, (p) => <Alert {...p} icon="check" tone="ok" lines={['Mọi logic trong', 'Spec Pack đều đủ rõ']} />],
    [1, (p) => <FileHand {...p} />],
    [2, (p) => (
      <g>
        <Who2 k="qa" x={160} y={240} s={1.2} talk t={p.t} u={p.u} />
        <Au u={p.u} at={0.3} dy={20}><Sheet x={340} y={130} w={300} h={250} cols={3} rows={5} ticks={[0, 1, 2, 3, 4]} /></Au>
        <Au u={p.u} at={0.6} dy={14}><Chip x={400} y={450} mid text="QA dùng bộ case ngay" icon="check" size={28} fill={C.okBg} color={C.ok} /></Au>
      </g>
    )],
  ],
  /* 47 Trường hợp 2: hai tài liệu lệch */ [
    [0, lap({ view: 'list', rows: rowsWith('Sent' as BcRow['s'], '1042', 'Diễn tập ca sáng'), hi: 0, menu: true, menuHi: 1 }, { text: 'Một ví dụ khác · Make a Copy', icon: 'list', y: 24 }, 1, 96)],
    [1, (p) => <Clash {...p} />],
    [2, (p) => <Clash {...p} hi={0} still />],
    [3, (p) => <Clash {...p} hi={1} still />],
  ],
  /* 48 Đánh dấu Cần xác nhận */ [
    [0, (p) => <FileHand {...p} />],
    [1, (p) => <Wb {...p} head={['Bước', 'Expected Result']} rows={[['Make a Copy', 'Form mở', 'ok'], ['Mở ID gốc', 'Bản gốc giữ nguyên', 'ok']]} />],
    [2, (p) => <Wb {...p} head={['Bước', 'Expected Result']} rows={[['Make a Copy', 'Form mở', 'ok'], ['Mở ID gốc', 'Bản gốc giữ nguyên', 'ok'], ['Thời điểm tạo', 'Cần xác nhận', 'wait']]} hi={2} still />],
  ],
  /* 49 AI hỏi lại */ [
    [0, (p) => <Clash {...p} />],
    [0, say('ai', 'qa', ['Ngay sau Make a Copy,', 'trước Save as Draft,', 'đã có ID riêng chưa?'], 'question'), 120],
  ],
  /* 50 BA xác nhận */ [
    [0, say('qa', 'ba', ['Draft được tạo ngay', 'và có ID riêng'], 'check')],
    [1, say('qa', 'ai', ['Đưa câu trả lời', 'vào Project'], 'chat')],
    [2, (p) => <Wb {...p} head={['Bước', 'Expected Result']} rows={[['Make a Copy', 'Form mở', 'ok'], ['Mở ID gốc', 'Bản gốc giữ nguyên', 'ok'], ['Thời điểm tạo', 'Draft ngay · BA xác nhận', 'ok']]} hi={2} still />],
    [3, (p) => <PairBc {...p} l={{ ...DRAFT_FORM, hiBtn: 2 }} r={{ view: 'list', newRow: true }} capL="Tab 1 · Form Details" capR="Tab 2 · Danh sách" mid="eye" />],
  ],
  /* 51 QA review lần cuối */ [
    [0, (p) => <Wb {...p} head={['Case', 'Review']} rows={[['TC-BE-001', 'Đã duyệt', 'ok'], ['TC-BE-002', 'Đã duyệt', 'ok'], ['TC-BE-003', 'Đã duyệt', 'ok']]} still />],
    [1, note('Đối chiếu từng case', [['doc', 'Phạm vi'], ['db', 'Dữ liệu'], ['list', 'Các bước'], ['eye', 'Kết quả mong đợi']], true, true)],
  ],
  /* 52 Bàn giao cho Automation */ [
    [0, (p) => <Handover {...p} />],
    [1, (p) => <TestRun {...p} title="Playwright · Automation" build="Build mới" lines={['Draft: lưu và mở lại', 'Scheduled → Active', 'Cancel: vẫn Canceled', 'Make a Copy: Draft mới']} />],
  ],
  /* 53 Từ Spec Pack đến workbook */ [
    [0, (p) => <Branch {...p} stage={0} />],
    [1, (p) => <Branch {...p} stage={1} />],
    [2, (p) => <Branch {...p} stage={2} />],
    [3, (p) => <Branch {...p} stage={3} />],
  ],
];
