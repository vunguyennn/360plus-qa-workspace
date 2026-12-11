import React from 'react';
import { C, Ic, Robot } from './art';
import { HP, Au, Chip, Chain, Note, Lap, Win, App } from './web';
import { Meet, Chat, Stairs, Cycle } from './Heroes';
import { DocGap, BugCard, SheetHero, Kanban, Package, Notebook, Road, Goal } from './Heroes2';
import {
  ChipRow, Hello, EnvDesk, Handbook, Org, Assign, AcaProject, AcaHub, AcaMentor, PromptStep, FiveQ, LapList, LapOpen, LapMenu, LapEdit,
  Pair2, D, DocLap, AskCard, Hand, Choose, Thumbs, Lanes, Gauge, Balance, TimeBar, Envelope, Restore, Ramp, Calendar, Plan, Update,
} from './Vig';
import { GptProject, GptCompare } from './Vig3';
import {
  LeadTest, QuizBot, QuizAsk, Explain, Variant, Review2, Reviewer, Receiver, Authority, DocCheck, GapBoard, Channel, PointUpdate,
  WeekSheet, Compare, BugRead, Missing, ScreenFlow, Shutter, Tabs, MentorDoc,
} from './Vig2';

// [first sentence of the beat, drawing, optional frame offset after that sentence starts]
export type BeatDef = [number, (p: HP) => React.ReactNode, number?];

const lst = { view: 'list' as const, hi: 1 };
const ch3 = (items: [string, string][]) => (p: HP) => <Chain u={p.u} t={p.t} items={items} />;

export const BEATS: BeatDef[][] = [
  /* 0 Mở Devices > Smartphone */ [
    [0, (p) => <Hello {...p} />],
    [1, (p) => <LapList {...p} />],
    [2, (p) => <LapList {...p} chips={[['list', 'Xem'], ['doc', 'Mở'], ['edit', 'Thao tác']]} />],
    [3, (p) => <LapList {...p} chips={[['layers', 'Tên'], ['list', 'ID'], ['check', 'Trạng thái']]} />],
    [4, (p) => <LapOpen {...p} />],
    [5, (p) => <LapMenu {...p} />],
  ],
  /* 1 Bài học đầu tiên */ [[0, (p) => <Cycle {...p} icons={['book', 'laptop', 'chat']} labels={['Học', 'Thực hành', 'Giải thích']} />]],
  /* 2 Định hướng cùng PM */ [[0, (p) => <Handbook {...p} />], [1, (p) => <Meet {...p} v="pm" />]],
  /* 3 Nhiệm vụ đầu tiên */ [[0, (p) => <Org {...p} />], [1, (p) => <Assign {...p} />], [2, (p) => <EnvDesk {...p} />]],
  /* 4 360 Plus QA Academy */ [[0, (p) => <Hand {...p} from="lead" icon="chat" text="ChatGPT" />], [1, (p) => <GptProject {...p} />], [2, (p) => <GptCompare {...p} />], [3, (p) => <AcaHub {...p} />], [4, (p) => <AcaMentor {...p} />]],
  /* 5 QA Lead kiểm tra AI Mentor */ [[0, (p) => <LeadTest {...p} />], [1, (p) => <g><Note u={p.u} title="Ba câu hỏi" rows={[['doc', 'Có đáp án rõ'], ['question', 'Thiếu yêu cầu'], ['chat', 'Yêu cầu ra quiz']]} /></g>], [2, (p) => <Meet {...p} v="check" />]],
  /* 6 Bắt đầu từ câu hỏi */ [[0, (p) => <Chat {...p} v="ask" />]],
  /* 7 Prompt cho AI QA Mentor */ [[0, (p) => <PromptStep {...p} k={0} />], [1, (p) => <PromptStep {...p} k={1} />], [2, (p) => <PromptStep {...p} k={2} />], [3, (p) => <PromptStep {...p} k={3} />]],
  /* 8 Đối chiếu tài liệu với màn hình */ [
    [0, (p) => <DocLap {...p} />],
    [1, (p) => <g><Note u={p.u} title="Ghi lại ba điều" rows={[['target', 'Dùng để làm gì'], ['pin', 'Thực hiện ở đâu'], ['lock', 'Điều kiện cần có']]} /></g>],
    [2, ch3([['list', 'Thứ tự học'], ['target', 'Chuẩn bị'], ['flag', 'Demo đầu']])],
  ],
  /* 9 Năm cấp độ học Smartphone */ [[0, (p) => <Stairs {...p} level={-1} />], [1, (p) => <FiveQ {...p} />]],
  /* 10 Foundation */ [[0, (p) => <Stairs {...p} level={0} />], [1, ch3([['laptop', 'Vào màn hình'], ['book', 'Thuật ngữ'], ['search', 'Nhận diện']]), 90]],
  /* 11 Core Features */ [[0, (p) => <Stairs {...p} level={1} />], [2, ch3([['search', 'Tìm'], ['doc', 'Mở'], ['eye', 'Đọc'], ['edit', 'Thao tác']])], [3, (p) => <Meet {...p} v="demo" />]],
  /* 12 Business Rules */ [[0, (p) => <Stairs {...p} level={2} />], [1, ch3([['lock', 'Ai được làm'], ['db', 'Dữ liệu'], ['eye', 'Kiểm tra']]), 60], [2, (p) => <DocGap {...p} />]],
  /* 13 QA Testing */ [[0, (p) => <Stairs {...p} level={3} />], [1, (p) => <Chain u={p.u} t={p.t} items={[['doc', 'AC'], ['db', 'Dữ liệu'], ['list', 'Test Case'], ['play', 'Chạy'], ['shield', 'Môi trường']]} />, 60]],
  /* 14 Advanced QA */ [
    [0, (p) => <Stairs {...p} level={4} />],
    [1, (p) => <ScreenFlow {...p} />],
    [2, (p) => <Pair2 {...p} left={{ ...lst, stale: true, warn: true }} right={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} capL="Danh sách" capR="Chi tiết" mid={{ icon: 'question', color: C.warn, fill: C.warnBg }} scan />],
  ],
  /* 15 Mục tiêu của buổi học */ [[0, (p) => <Calendar {...p} title="Hôm nay" text="Mục tiêu nhỏ" icon="target" />], [1, (p) => <Goal {...p} />]],
  /* 16 Đọc nguồn rồi tự thực hành */ [
    [0, (p) => <MentorDoc {...p} />],
    [1, ch3([['search', 'Tìm thiết bị'], ['eye', 'Mở chi tiết'], ['link', 'Đối chiếu']])],
    [2, (p) => <QuizAsk {...p} />],
  ],
  /* 17 Quiz · Hai smartphone trùng tên */ [[0, (p) => (
    <g>
      <Au u={p.u} at={0.02} dy={-14}><Chip x={400} y={20} mid text="AI Mentor hỏi" icon="spark" size={30} fill={C.primary} color="#fff" /></Au>
      <Pair2 {...p} left={D('ID 4F2A')} right={D('ID 9C71')} mid={{ icon: 'question', color: C.warn, fill: C.warnBg }} idL="ID 4F2A" idR="ID 9C71" idAt={0.4} scan ring sy={100} />
    </g>
  )]],
  /* 18 Feedback từ AI Mentor */ [
    [0, (p) => <Pair2 {...p} left={D('ID 4F2A')} right={D('ID 9C71')} idL="ID 4F2A" idR="ID 9C71" idAt={0.2} scan mid={{ icon: 'search', color: C.primary, fill: C.soft }} />],
    [1, (p) => (
      <g>
        <Pair2 {...p} left={D('ID 4F2A')} right={D('ID 9C71')} idL="ID 4F2A" idR="ID 9C71" idAt={0.05} sy={60} />
        <Au u={p.u} at={0.3} dx={-20}><Robot x={200} y={520} s={0.5} t={p.t} talk /></Au>
        <Au u={p.u} at={0.4} dx={20}><Chip x={300} y={470} text="Ghi cả ID" icon="link" size={30} fill={C.hookKey} color={C.ink} stroke={C.warn} /></Au>
      </g>
    )],
    [2, (p) => <Reviewer {...p} text="Làm lại đúng luồng" icon="loop" />],
  ],
  /* 19 Tổng kết cuối buổi */ [[0, (p) => <Notebook {...p} v="wrap" />], [1, (p) => <Calendar {...p} text="Thao tác quản lý" icon="edit" />]],
  /* 20 Yêu cầu đang thiếu một điều kiện */ [
    [0, (p) => <DocLap {...p} app={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} rows={[['doc', 'Sau khi lưu'], ['eye', 'Trang chi tiết']]} />],
    [1, (p) => <Pair2 {...p} left={{ ...lst, stale: true, warn: true }} right={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} capL="Danh sách" capR="Chi tiết" mid={{ icon: 'clock', color: C.warn, fill: C.warnBg }} />],
  ],
  /* 21 Needs Confirmation */ [[0, (p) => <Chat {...p} v="ask" />], [1, (p) => <DocCheck {...p} />], [2, (p) => <DocGap {...p} />], [3, (p) => <GapBoard {...p} />]],
  /* 22 Hỏi ngay trên work item */ [[0, (p) => <Chat {...p} v="ticket" />]],
  /* 23 Xác nhận thời điểm cập nhật */ [
    [0, (p) => <DocLap {...p} app={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} rows={[['doc', 'Yêu cầu'], ['eye', 'Trang chi tiết']]} />],
    [1, (p) => <g><Lap t={p.t} y={100} view="list" hi={1} stale warn /><Au u={p.u} at={0.1} dy={-14}><Chip x={400} y={30} mid text="Danh sách có giá trị mới?" icon="question" size={28} fill={C.hookKey} color={C.ink} /></Au></g>],
    [2, (p) => <Chat {...p} v="when" />],
  ],
  /* 24 Đưa câu trả lời về đúng chỗ */ [
    [0, (p) => <Meet {...p} v="tag" />],
    [1, (p) => <g><Note u={p.u} title="Ghi lại" ok rows={[['chat', 'Câu trả lời'], ['link', 'Nguồn']]} y={90} /></g>],
    [2, (p) => <Channel {...p} />],
  ],
  /* 25 Tám tuần thực hành */ [[0, (p) => <Road {...p} v="weeks" />], [1, (p) => <Ramp {...p} />]],
  /* 26 Khám phá màn hình Smartphone */ [
    [0, (p) => <g><Lap t={p.t} x={-60} y={130} s={0.72} view="list" hi={1} /><Note u={p.u} x={500} y={60} w={290} size={26} title="Việc làm được" rows={[['list', 'Xem'], ['doc', 'Mở'], ['edit', 'Thao tác']]} /></g>],
    [1, (p) => <LapOpen {...p} />],
    [2, (p) => <DocLap {...p} app={{ view: 'menu', hi: 1 }} rows={[['edit', 'Thao tác'], ['lock', 'Quyền'], ['book', 'Tài liệu']]} />],
  ],
  /* 27 Demo cuối tuần đầu */ [
    [0, (p) => <Explain {...p} />],
    [1, ch3([['pin', 'Đường vào'], ['search', 'Tìm thiết bị'], ['eye', 'Mở chi tiết']])],
    [2, (p) => <g><Note u={p.u} title="Ghi rõ" rows={[['book', 'Nguồn đã xem'], ['question', 'Cần Lead giải thích']]} y={90} /></g>],
  ],
  /* 28 Thực hành một luồng đầy đủ */ [
    [0, (p) => <Choose {...p} title="Chọn một luồng" items={[['search', 'Tìm & mở'], ['edit', 'Sửa & lưu'], ['eye', 'Kiểm tra']]} pick={1} />],
    [1, ch3([['search', 'Tìm máy mẫu'], ['doc', 'Mở chi tiết'], ['edit', 'Thao tác']])],
    [2, (p) => <LapEdit {...p} step="before" />],
    [3, (p) => <LapEdit {...p} step="reopen" />],
    [4, (p) => <Restore {...p} />],
  ],
  /* 29 Demo và tình huống trùng tên */ [
    [0, (p) => <AskCard {...p} who="lead" icon="question" text="Mở nhầm máy?" />],
    [1, (p) => <Pair2 {...p} left={D('ID 4F2A')} right={D('ID 9C71')} idL="ID 4F2A" idR="ID 9C71" idAt={0.1} scan mid={{ icon: 'search', color: C.primary, fill: C.soft }} />],
    [2, (p) => <Variant {...p} />],
  ],
  /* 30 Khoanh phạm vi của task */ [
    [0, (p) => <DocLap {...p} app={D('ID 4F2A', { value: 'Giá trị A', hiId: false })} rows={[['doc', 'Task thật'], ['edit', 'Cập nhật thiết bị']]} />],
    [1, (p) => (
      <g>
        <Au u={p.u} at={0.02} dx={-30}><DocPlaceholder /></Au>
        <Au u={p.u} at={0.25} dx={30}><Chip x={330} y={120} text="Bắt đầu ở đâu" icon="flag" size={27} fill="#fff" stroke={C.line} /></Au>
        <Au u={p.u} at={0.5} dx={30}><Chip x={330} y={230} text="Dữ liệu thay đổi" icon="db" size={27} fill="#fff" stroke={C.line} /></Au>
        <Au u={p.u} at={0.75} dx={30}><Chip x={330} y={340} text="Xác minh ở đâu" icon="eye" size={27} fill={C.primary} color="#fff" /></Au>
      </g>
    )],
    [2, (p) => <Chat {...p} v="ticket" />],
  ],
  /* 31 Đọc lại một bug Smartphone */ [[0, (p) => <BugRead {...p} />], [1, (p) => <BugCard {...p} />], [2, (p) => <Compare {...p} />]],
  /* 32 Viết Test Case cho hai nơi hiển thị */ [
    [0, (p) => <Pair2 {...p} left={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} right={{ ...lst, showId: true }} capL="Mở lại chi tiết" capR="Tải lại danh sách" badgeL="check" badgeR="check" />],
    [1, (p) => <SheetHero {...p} v="cases" />],
  ],
  /* 33 Feedback giữa kỳ từ QA Lead */ [
    [0, (p) => <AskCard {...p} who="lead" icon="search" text="Chọn đúng máy?" />],
    [1, (p) => <AskCard {...p} who="lead" icon="eye" text="Xác minh ở đâu?" />],
  ],
  /* 34 Cập nhật Test Case sau feedback */ [
    [0, (p) => <SheetHero {...p} v="update" />],
    [1, (p) => <Hand {...p} from="lead" icon="flag" text="Task kế tiếp" />],
    [2, (p) => <Review2 {...p} />],
  ],
  /* 35 Chạy test và lưu evidence */ [
    [0, (p) => <g><Note u={p.u} title="Ghi trước khi chạy" y={30} rows={[['layers', 'Build'], ['list', 'Thông tin nhận diện'], ['doc', 'Giá trị ban đầu'], ['check', 'Điều kiện cần có']]} /></g>],
    [1, (p) => <Shutter {...p} />],
    [2, (p) => <Thumbs {...p} />],
    [3, (p) => <Thumbs {...p} match />],
  ],
  /* 36 Blocker */ [
    [0, (p) => <Missing {...p} />],
    [1, (p) => <g><Note u={p.u} title="Ghi blocker" rows={[['stop', 'Phần bị block', C.coral], ['db', 'Dữ liệu còn thiếu'], ['users', 'Ai đang hỗ trợ']]} y={60} /></g>],
    [2, (p) => <Lanes {...p} />],
    [3, (p) => <g><Lap t={p.t} y={70} view="detail" showId value="Giá trị B" changed saved /><ChipRow u={p.u} y={520} items={[['check', 'Thiết bị sẵn sàng'], ['layers', 'Build đã chạy']]} size={27} /></g>],
  ],
  /* 37 Báo bug Smartphone */ [
    [0, (p) => <Pair2 {...p} left={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} right={{ ...lst, stale: true, showId: true }} capL="Chi tiết" capR="Danh sách" mid={{ icon: 'x', color: C.coral, fill: C.coralBg }} badgeR="x" />],
    [1, (p) => <Pair2 {...p} left={D('ID 4F2A')} right={{ ...lst, showId: true }} idL="ID 4F2A" idR="ID 4F2A" idAt={0.1} mid={{ icon: 'link', color: C.primary, fill: C.hookKey }} scan />],
    [2, (p) => <BugCard {...p} />],
    [3, (p) => <Reviewer {...p} text="Review trước khi đăng" icon="eye" />],
  ],
  /* 38 Retest trên build mới */ [
    [0, (p) => <g><Lap t={p.t} y={90} s={0.8} view="list" hi={1} /><Au u={p.u} at={0.1} dy={-14}><Chip x={400} y={24} mid text="Build mới" icon="layers" size={32} fill={C.hookKey} color={C.ink} stroke={C.warn} /></Au><Au u={p.u} at={0.3} sc={0.4}><Ic n="loop" x={690} y={60} size={70} color={C.primary} sw={2.6} /></Au></g>],
    [1, (p) => <Pair2 {...p} left={{ ...lst, showId: true }} right={D('ID 4F2A', { value: 'Giá trị mới', changed: true, hiId: false })} capL="Danh sách" capR="Chi tiết" badgeL="check" badgeR="check" />],
    [2, (p) => <Pair2 {...p} left={{ ...lst, showId: true }} right={D('ID 4F2A', { value: 'Giá trị mới', hiId: false })} capL="Danh sách" capR="Chi tiết" badgeL="check" badgeR="x" mid={{ icon: 'bug', color: C.coral, fill: C.coralBg, at: 0.7 }} />],
    [3, (p) => <Hand {...p} from="lead" icon="bug" text="Bug mẫu" />],
  ],
  /* 39 Tự phụ trách một task nhỏ */ [[0, (p) => <Hand {...p} from="lead" icon="flag" text="Task nhỏ" />], [1, (p) => <Plan {...p} />], [2, (p) => <Update {...p} />]],
  /* 40 PM đổi ưu tiên trước buổi demo */ [
    [0, (p) => <Meet {...p} u={p.u * 0.4} v="priority" />],
    [1, (p) => <Meet {...p} u={0.4 + p.u * 0.6} v="priority" />],
    [2, (p) => <g><Note u={p.u} title="Bàn giao" y={60} rows={[['check', 'Phần đã xác minh', C.ok], ['question', 'Phần còn mở', C.warn], ['shield', 'Rủi ro', C.coral]]} /></g>],
    [3, (p) => <Receiver {...p} />],
  ],
  /* 41 Chuẩn bị review tuần tám */ [
    [0, (p) => <Choose {...p} title="Chọn task trình bày" items={[['doc', 'Task A'], ['doc', 'Task B'], ['doc', 'Task C']]} pick={1} />],
    [1, (p) => <Package {...p} />],
    [2, (p) => <Hand {...p} from="lead" icon="doc" text="Story mẫu" />],
  ],
  /* 42 Minh họa việc áp dụng feedback */ [[0, (p) => <WeekSheet {...p} week={4} />], [2, (p) => <WeekSheet {...p} week={7} />], [3, (p) => <SheetHero {...p} v="ba" />]],
  /* 43 Theo dõi tiến độ học */ [[0, (p) => <Notebook {...p} v="track" />], [1, ch3([['edit', 'Hôm nay làm gì'], ['question', 'Cần xác nhận'], ['arrow', 'Bước tiếp theo']])]],
  /* 44 Evidence có thể đối chiếu */ [
    [0, (p) => <Thumbs {...p} unsure />],
    [1, ch3([['list', 'Ghi ID trước'], ['edit', 'Thao tác'], ['camera', 'Thu evidence']])],
    [2, (p) => <Thumbs {...p} match />],
  ],
  /* 45 Ôn lại và thực hành lần nữa */ [
    [0, (p) => <QuizBot {...p} />],
    [1, (p) => <Cycle {...p} icons={['question', 'laptop', 'edit']} labels={['Quiz', 'Chạy lại', 'Ghi chú']} center="loop" />],
    [2, (p) => <Calendar {...p} title="Review sau" text="Kết quả thực hành" icon="chart" />],
  ],
  /* 46 Final Assessment · Sau hai tháng */ [[0, (p) => <Meet {...p} v="final" />], [1, (p) => <Envelope {...p} />], [2, (p) => <Tabs {...p} />]],
  /* 47 10 phút · QA mới trình bày */ [
    [0, (p) => <TimeBar {...p} />],
    [1, (p) => <Meet {...p} v="present" />],
    [2, (p) => <Pair2 {...p} left={{ ...lst, showId: true }} right={D('ID 4F2A', { hiId: false })} capL="Danh sách" capR="Chi tiết" mid={{ icon: 'eye', color: C.primary, fill: C.soft }} badgeL="check" badgeR="check" />],
  ],
  /* 48 15 phút · QA Lead trao đổi */ [
    [0, (p) => <Meet {...p} v="lead" />],
    [1, (p) => <AskCard {...p} who="lead" icon="search" text="Nhận diện máy?" min={15} />],
    [2, (p) => <AskCard {...p} who="lead" icon="doc" text="Yêu cầu nào?" min={15} />],
    [3, (p) => <AskCard {...p} who="lead" icon="loop" text="Retest phần nào?" min={15} />],
  ],
  /* 49 10 phút · PM trao đổi */ [
    [0, (p) => <Meet {...p} v="pmq" />],
    [1, (p) => <AskCard {...p} who="pm" icon="bell" text="Báo blocker?" min={10} />],
    [2, (p) => <AskCard {...p} who="pm" icon="clock" text="Làm gì khi chờ?" min={10} />],
    [3, (p) => <AskCard {...p} who="pm" icon="list" text="Tiến độ ở đâu?" min={10} />],
    [4, (p) => <PointUpdate {...p} />],
  ],
  /* 50 Đánh giá và chốt kết quả */ [
    [0, (p) => <QuizBot {...p} />],
    [1, (p) => <Gauge {...p} />],
    [2, (p) => <Balance {...p} />],
    [3, (p) => <Authority {...p} />],
    [4, (p) => <Meet {...p} v="verdict" />],
  ],
  /* 51 Từ bài học đầu tiên đến task thực tế */ [
    [0, (p) => <g><LapList {...p} /><Au u={p.u} at={0.05} dy={-14}><Chip x={400} y={20} mid text="Ngày đầu" icon="cal" size={30} fill={C.primary} color="#fff" /></Au></g>],
    [1, (p) => <Road {...p} v="journey" />],
  ],
];

const DocPlaceholder: React.FC = () => <g><DocBox /></g>;
import { Doc } from './art';
const DocBox: React.FC = () => <Doc x={30} y={60} w={260} h={400} lines={10} hi={[1, 2, 6]} title="AC" />;
export { Win, App };
