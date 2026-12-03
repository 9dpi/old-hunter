/* Old Hunter Dungeon v1.3 — Hồ sơ nhân vật
   File này CHỈ chứa nội dung chữ. Số liệu balance nằm trong game.js (Data.PARTY_TPL). */
window.Lore = window.Lore || {};
Lore.characters = {
  alden: {
    name: 'Alden',
    title: 'Kỵ sĩ Cận vệ Tro Tàn',
    icon: '🗡️',
    quote: 'Một tòa thành đã mất dưới chân ta. Ta sẽ không để mất thêm ai.',
    desc: 'Người giữ cổng Đông trong đêm thành Tro Tàn thất thủ. Mười năm sau, ông vẫn mang theo tấm khiên nứt và danh sách những người ông không kịp cứu.',
    backstory: [
      'Alden lớn lên trong doanh trại, học cầm kiếm trước khi học viết. Khi hầm mộ dưới thành bắt đầu thở ra hơi lạnh, chính ông là người xin xuống dưới — và cũng là người duy nhất trở lên.',
      'Đêm thành thất thủ, ông giữ cổng Đông suốt bốn giờ để dân chạy qua. Không ai ra lệnh cho ông rút. Ông tự rút — khi sau lưng không còn ai.',
      'Giờ đây ông dẫn Mira và Neris xuống tầng sâu nhất để tìm thứ ông gọi là Ấn Tro: kẻ đã biến người thành tro, và cũng là thứ duy nhất có thể trả lại tên cho những người đã mất.',
    ],
  },
  mira: {
    name: 'Mira',
    title: 'Nữ tu của Thánh đường Tro',
    icon: '✨',
    quote: 'Ánh sáng không tắt. Nó chỉ chờ ta đủ can đảm để nhìn thấy.',
    desc: 'Người chữa trị duy nhất còn lại của Thánh đường Tro. Cô tin rằng mọi vết thương đều có tên, và mọi cái tên đều có thể gọi về.',
    backstory: [
      'Chị gái cô — Sơ Elenne — là người đầu tiên bước xuống hầm mộ khi hơi lạnh tràn lên thành phố. Sơ không trở về, nhưng mỗi sáng, nến trong phòng nguyện vẫn cháy.',
      'Mira học phép chữa trị từ những cuốn sách Sơ để lại, tự vá lại từng trang bị mất. Cô không giỏi chiến đấu; cô giỏi giữ người khác đứng dậy.',
      'Dưới ánh nến, cô vẫn thì thầm tên những người đã mất. Cô tin rằng dưới tầng sâu nhất, có thứ gì đó đang lắng nghe.',
    ],
  },
  neris: {
    name: 'Neris',
    title: 'Kẻ trộm của Chợ Ngầm',
    icon: '🏹',
    quote: 'Không có lối nào bị khoá. Chỉ có lối ta chưa tìm ra.',
    desc: 'Lớn lên trong hệ thống cống dưới chợ ngầm, Neris biết thành phố này bằng tai và bằng bước chân. Cô xuống hầm mộ vì một lý do cô chưa kể.',
    backstory: [
      'Neris mồ côi từ nhỏ, sống bằng cách mở những cánh cửa mà người khác quên khoá. Năm mười lăm tuổi, cô tìm thấy một chiếc chìa khoá đồng trong xác một con tàu — chiếc chìa không vừa bất kỳ ổ khoá nào trên mặt đất.',
      'Cô theo đội của Alden không phải vì tiền, mà vì một tin đồn: dưới tầng sâu nhất có một cánh cửa không có ổ khoá, chỉ có một lỗ đúng hình chiếc chìa.',
      'Neris cười nhiều nhất trong ba người, và là người duy nhất không bao giờ nói về quá khứ của mình.',
    ],
  },
};
