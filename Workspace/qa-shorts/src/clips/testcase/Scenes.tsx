import React from 'react';
import {useCurrentFrame} from 'remotion';
import {snap, visible} from '../../anim';
import {safe, theme} from '../../theme';
import {Card, Chip, IcCheck, IcDoc, IcList, IcPerson, IcQuestion, IcSpark, IconBox, Txt} from '../../kit/ui';
import {cue, sc, T} from './script';

type Beat = {label: string; text: string; at?: number; tone?: 'soft' | 'warn' | 'ok'};
const stories: Record<number, {title: string; beats: Beat[]}> = {
  2: {title: 'Yêu cầu và test case', beats: [
    {label: 'Yêu cầu', text: 'Có nút Hủy', tone: 'soft'},
    {label: 'QA cần biết', text: 'Mở lại sẽ thấy giá trị nào?', at: .48, tone: 'warn'},
  ]},
  3: {title: 'Test case 360 Plus', beats: [
    {label: 'Đã có', text: 'Case nào đã được viết?', at: .38},
    {label: 'Cần sửa', text: 'Case nào cần cập nhật?', at: .58},
    {label: 'Còn thiếu', text: 'Tình huống nào chưa kiểm tra?', at: .74, tone: 'warn'},
  ]},
  4: {title: 'Project trong ChatGPT', beats: [
    {label: 'Quy chuẩn', text: 'Cách viết test case của team', at: .20},
    {label: 'Spec Pack', text: 'Yêu cầu của Alert Center', at: .57},
    {label: 'Test case', text: 'Các case hiện có', at: .77},
  ]},
  5: {title: 'AI đối chiếu hai nguồn', beats: [
    {label: 'Đề xuất', text: 'Giữ · Cập nhật · Bổ sung', at: .19},
    {label: 'Căn cứ', text: 'Ghi yêu cầu hoặc quy tắc cho từng kết quả mong đợi', at: .54, tone: 'ok'},
  ]},
  7: {title: 'Kết quả mong đợi', beats: [
    {label: 'Còn thiếu', text: 'Dữ liệu có được giữ sau khi Hủy?', at: .24, tone: 'warn'},
    {label: 'QA → BA', text: 'Ghi câu hỏi để xác nhận', at: .66},
  ]},
  8: {title: 'QA trao đổi với BA', beats: [
    {label: 'QA hỏi', text: 'Mở lại mục thì trường vừa sửa hiện giá trị nào?', at: .05},
    {label: 'Giả sử BA xác nhận', text: 'Bỏ thay đổi chưa lưu, giữ giá trị cũ', at: .55, tone: 'ok'},
  ]},
  10: {title: 'Đối chiếu Hủy và Lưu', beats: [
    {label: 'Hủy', text: 'Lưu kèm nguồn xác nhận của BA', tone: 'ok'},
    {label: 'Lưu', text: 'Mở lại thì kiểm tra gì?', at: .42},
    {label: 'Căn cứ riêng', text: 'Xác nhận kết quả mong đợi của trường hợp Lưu', at: .72, tone: 'warn'},
  ]},
  11: {title: 'Bàn giao cho automation', beats: [
    {label: 'Dữ liệu đầu vào', text: 'Bắt đầu với dữ liệu nào?', at: .17},
    {label: 'Các bước', text: 'Thao tác theo thứ tự nào?', at: .32},
    {label: 'Kết quả mong đợi', text: 'Dựa vào đâu để kết luận case đạt?', at: .48, tone: 'ok'},
  ]},
  12: {title: 'Test case có thể kiểm chứng', beats: [
    {label: 'AI', text: 'Soạn nháp và chỉ ra chỗ còn thiếu'},
    {label: 'BA', text: 'Xác nhận hành vi mong đợi', at: .45},
    {label: 'QA', text: 'Viết test case có thể chạy và kiểm chứng', at: .66, tone: 'ok'},
  ]},
};

const Arrive: React.FC<{from: number; children: React.ReactNode}> = ({from, children}) => {
  const p = snap(useCurrentFrame() - from, 13);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>{children}</div>;
};

const Story: React.FC<{n: number}> = ({n}) => {
  const {title, beats} = stories[n];
  return (
    <Card style={{padding: 28}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24}}>
        <IconBox>{n === 5 ? <IcSpark /> : n === 8 ? <IcPerson /> : <IcList />}</IconBox>
        <Txt size={48} weight={800}>{title}</Txt>
      </div>
      <div style={{display: 'grid', gap: 16}}>
        {beats.map(({label, text, at = 0, tone = 'soft'}) => (
          <Arrive key={label} from={cue(n, at)}>
            <div style={{background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 22, padding: 20}}>
              <Chip text={label} tone={tone} size={28} />
              <Txt size={40} style={{marginTop: 10}}>{text}</Txt>
            </div>
          </Arrive>
        ))}
      </div>
    </Card>
  );
};

const CancelExample: React.FC<{n: 1 | 9}> = ({n}) => {
  const f = useCurrentFrame();
  const edited = cue(n, n === 1 ? .14 : .27);
  const canceled = cue(n, n === 1 ? .32 : .49);
  const reopened = cue(n, n === 1 ? .52 : .63);
  const done = f >= reopened;
  const closing = f >= canceled && !done;
  const value = closing || (n === 1 && done)
    ? null
    : f >= edited && !done ? 'Ca chiều' : 'Ca sáng';
  const highlighted = snap(f - canceled, 10) * (1 - snap(f - reopened, 10));
  return (
    <>
      <Card style={{padding: 34}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28}}>
          <IconBox><IcDoc /></IconBox>
          <Txt size={52} weight={800}>Alert Center</Txt>
        </div>
        <div style={{background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 22, padding: 28}}>
          <Txt size={34} color={theme.sub}>{closing ? 'Mục đã đóng' : 'Giá trị của trường'}</Txt>
          {!closing && (
            <div style={{background: theme.card, border: `2px solid ${theme.line}`, borderRadius: 18, padding: 24, marginTop: 14}}>
              <Txt size={64} color={value && value === 'Ca chiều' ? theme.primary : theme.ink}>{n === 1 && !done ? (f < edited ? 'Giá trị cũ' : 'Giá trị vừa nhập') : value ?? '?'}</Txt>
            </div>
          )}
        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 24}}>
          {done ? <Chip text="Mở lại" tone={n === 9 ? 'ok' : 'soft'} size={38} /> : (
            <>
              <Chip text="Hủy" tone={f >= canceled ? 'warn' : 'soft'} size={38} style={{transform: `scale(${1 + .05 * highlighted})`}} />
              <Chip text="Lưu" tone="soft" size={38} />
            </>
          )}
        </div>
      </Card>
      <Arrive from={reopened}>
        <Card style={{padding: 26, marginTop: 24, display: 'flex', alignItems: 'center', gap: 20}}>
          <IconBox tone={n === 9 ? 'ok' : 'warn'}>
            {n === 9 ? <IcCheck color={theme.ok} from={reopened} /> : <IcQuestion color={theme.warn} />}
          </IconBox>
          <Txt size={44}>{n === 9 ? 'Giữ giá trị cũ: Ca sáng' : 'Giá trị cũ hay giá trị vừa nhập?'}</Txt>
        </Card>
      </Arrive>
    </>
  );
};

const Steps: React.FC = () => (
  <Card style={{padding: 30}}>
    <Txt size={48} weight={800} style={{marginBottom: 24}}>Các bước tái hiện</Txt>
    {['Mở một mục có dữ liệu', 'Sửa một trường', 'Bấm Hủy', 'Mở lại mục'].map((label, i) => {
      const at = cue(6, [.27, .45, .60, .76][i]);
      return (
        <Arrive key={label} from={at}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: 18, marginBottom: 12, borderRadius: 18, background: theme.bg}}>
            <IconBox tone="soft" size={58}><IcCheck size={32} color={theme.primary} from={at} /></IconBox>
            <Txt size={42}>{label}</Txt>
          </div>
        </Arrive>
      );
    })}
  </Card>
);

export const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  const n = Array.from({length: 12}, (_, i) => 12 - i)
    .find(i => f >= sc(i).start - 4) ?? 1;
  const from = n === 1 ? -18 : sc(n).start - 4;
  const to = n === 12 ? T.endStart + 1 : sc(n + 1).start - 4;
  const opacity = visible(f, from, to, 6);
  return (
    <div style={{
      position: 'absolute', top: 520, left: safe.x0 + 8, width: safe.w - 16,
      opacity, transform: `translateX(${(1 - snap(f - from, 16)) * 54}px)`,
    }}>
      {n === 1 || n === 9 ? <CancelExample n={n} /> : n === 6 ? <Steps /> : <Story n={n} />}
    </div>
  );
};
