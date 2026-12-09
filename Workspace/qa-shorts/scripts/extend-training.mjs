// One-off: build the 24-sentence training script (approved 14 + 10 new) from the committed 14-sentence script.json.
// Usage: git checkout src/clips/training/script.json && node scripts/extend-training.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const file = resolve(import.meta.dirname, '../src/clips/training/script.json');
const s = JSON.parse(readFileSync(file, 'utf8'));
if (s.sentences.length !== 14) throw new Error('expected the 14 approved sentences, found ' + s.sentences.length);
const o = s.sentences;
const N = (say, sub, gap) => ({ role: 'dẫn', say, sub, gap });

const out = [
  o[0],
  N('Team tạo một Project AI, chứa toàn bộ kiến thức về 360 Plus.', '*Project AI*|toàn bộ kiến thức', 0.4),
  o[1], o[2],
  N('Khi cần hiểu gì, bạn ấy hỏi AI. AI trả lời dựa trên kiến thức trong Project, và chỉ ra tài liệu liên quan.', 'Hỏi AI, trả lời từ *Project*|chỉ *tài liệu* liên quan', 0.5),
  o[3],
  N('AI đưa quiz, bạn ấy tự trả lời trước, rồi mới xem góp ý.', 'Tự *trả lời* trước|rồi mới xem *góp ý*', 0.4),
  o[4],
  N('Project có một rule quan trọng: AI không được tự cập nhật kiến thức theo lời người học.', 'Rule quan trọng:|AI *không tự cập nhật*', 0.5),
  N('Ví dụ: người mới viết rằng Workspace Admin không có quyền thấy Settings.', 'Người mới: Admin|*không thấy* Settings', 0.4),
  N('AI không nghe theo, mà phản bác, và đối chiếu với kiến thức đã có.', 'AI *phản bác*|đối chiếu *kiến thức*', 0.5),
  N('Kiến thức chỉ được thay đổi khi team xác nhận.', 'Chỉ đổi khi|*team xác nhận*', 0.7),
  o[5], o[6], o[7], o[8],
  N('Sau khi xác minh và làm xong quiz, AI nhận xét kết quả.', 'Xác minh, làm xong quiz|AI *nhận xét*', 0.4),
  N('Nắm vững thì học tiếp, chưa vững thì ôn lại bằng một ví dụ khác.', 'Vững: học *tiếp*|Chưa vững: *ôn lại*', 0.7),
  o[9], o[10], o[11], o[12],
  N('Với training, team xem QA mới tự thực hành, giải thích và xác minh được đến đâu.', 'QA mới tự *thực hành*|*giải thích* và *xác minh*', 0.5),
  o[13],
];
s.sentences = out;
writeFileSync(file, JSON.stringify(s, null, 2) + '\n');
console.log(out.length + ' sentences, ' + out.reduce((a, x) => a + x.say.length, 0) + ' chars');
