/* Old Hunter Dungeon v1.3 — Sổ tay vật phẩm
   Khoá theo key trong Data.ITEMS / ELEM_ITEMS / WEAPONS / ARMORS.
   Chỉ chứa nội dung chữ; chỉ số và giá vẫn lấy từ game.js. */
window.Lore = window.Lore || {};
Lore.items = {
  /* ---------- Tiêu hao ---------- */
  potion: {
    flavor: 'Lọ thuỷ tinh đỏ, nút bần, nhãn viết tay.',
    lore: 'Công thức của Thánh đường Tro: nhựa thông, muối, và một câu kinh đọc đúng lúc. Vị rất tệ, nhưng vết thương khép lại trước khi bạn kịp phàn nàn.',
  },
  ether: {
    flavor: 'Bình sứ nhỏ, chất lỏng ánh bạc không chạm đáy.',
    lore: 'Không phải nước. Ether là phần dư của một câu thần chú chưa kịp tan, được giữ lại bằng sáp ong và bạc. Uống vào nghe thấy tiếng mình đang nghĩ.',
  },
  phoenix: {
    flavor: 'Một chiếc lông vũ đỏ, vẫn còn ấm.',
    lore: 'Không ai ở thành Tro từng thấy phượng hoàng. Người ta chỉ biết rằng lông vũ này ấm hơn nhiệt độ của bất cứ bàn tay nào cầm nó — và rằng nó chưa bao giờ cháy.',
  },

  /* ---------- Nguyên tố ---------- */
  fire_arrow: {
    flavor: 'Mũi tên có đầu quấn giẻ tẩm dầu.',
    lore: 'Cách rẻ nhất để biến một mũi tên thường thành một mũi tên không thể bỏ qua. Cháy khoảng bốn nhịp thở — đủ cho một cú ném.',
  },
  fireball: {
    flavor: 'Quả cầu dầu nén trong vỏ đất sét.',
    lore: 'Thứ này không ném bằng tay không. Vỏ ngoài vỡ ngay khi rời tay, và người ném phải đứng ngoài tầm ba bước.',
  },
  ice_shard: {
    flavor: 'Mảnh băng không tan, buộc trong vải dày.',
    lore: 'Băng lấy từ tầng hầm đông cứng dưới Thánh đường, nơi mùa đông cuối cùng vẫn chưa kết thúc. Vẫn lạnh sau nhiều năm.',
  },
  blizzard: {
    flavor: 'Bình kim loại phủ sương, mở nắp là thấy tuyết.',
    lore: 'Một cơn bão nhỏ bị nhốt trong bình. Ai mở nó đều có cảm giác mình vừa làm điều gì đó rất sai — nhưng hiệu quả thì không ai phủ nhận.',
  },
  thunder: {
    flavor: 'Ống đồng quấn dây, kêu lách tách.',
    lore: 'Bắt sét là nghề của những kẻ liều mạng. Đóng nó vào ống đồng là nghề của những kẻ liều mạng và còn sống.',
  },
  holy_water: {
    flavor: 'Bình bạc khắc kín chữ, nước trong như không có gì.',
    lore: 'Nước này không chữa lành. Nó chỉ nhắc cho thứ bóng tối nhớ rằng nó đang ở sai chỗ.',
  },
  poison_vial: {
    flavor: 'Lọ đen nhám, nút cao su, dán nhãn bằng hình vẽ.',
    lore: 'Chiết từ nhựa cây dưới tầng nước. Người pha chế đầu tiên chết vì nó; người thứ hai viết lại công thức và bán cho cả hai phía.',
  },

  /* ---------- Vũ khí ---------- */
  iron_sword: {
    flavor: 'Kiếm lính, lưỡi đã mòn một bên.',
    lore: 'Vũ khí tiêu chuẩn của Cận vệ Tro Tàn. Không đẹp, không nhanh, nhưng có hàng nghìn bản sao và không bản nào gỉ vì lười bảo dưỡng.',
  },
  steel_sword: {
    flavor: 'Lưỡi thép sáng, chuôi bọc da.',
    lore: 'Thép của vùng mỏ phía bắc, rèn đúng cách. Nó không hứa sẽ thắng, chỉ hứa sẽ không gãy trước.',
  },
  flame_blade: {
    flavor: 'Lưỡi kiếm có vệt đỏ chạy dọc sống.',
    lore: 'Rèn trong lò của Thánh đường, nơi than được đốt bằng tro của người đã khuất. Vệt đỏ không phải sơn — nó ấm lên khi có thứ gì đó đáng chết ở gần.',
  },
  oak_staff: {
    flavor: 'Gậy gỗ sồi, đầu quấn dây vải.',
    lore: 'Không có phép thuật nào trong gỗ. Phép nằm ở người cầm — cây gậy chỉ giúp họ khỏi phải nói to.',
  },
  holy_rod: {
    flavor: 'Gậy bạc mảnh, đầu khắc hình mặt trời.',
    lore: 'Bạc dẫn phép tốt hơn gỗ, và cũng dẫn đau tốt hơn. Các nữ tu của Tro thường bị bỏng tay khi dùng quá sức.',
  },
  sage_staff: {
    flavor: 'Gậy đen, đầu gắn một viên đá không phản chiếu gì.',
    lore: 'Đá này từng nằm trong vòng tròn của lich. Nó không phản chiếu ánh sáng vì nó đang giữ lại một câu thần chú chưa đọc xong.',
  },

  /* ---------- Giáp ---------- */
  leather: {
    flavor: 'Áo da mềm, đường khâu đã sờn.',
    lore: 'Loại giáp phổ biến nhất dưới hầm mộ: nhẹ, im, và không ai tiếc khi nó rách.',
  },
  chain: {
    flavor: 'Áo xích nặng, mắt lưới đều tăm tắp.',
    lore: 'Kỵ sĩ Cận vệ mặc loại này khi đứng tuyến đầu. Nó không chặn được một cú búa — nhưng nó chặn được mười cú kiếm trước khi bạn ngã.',
  },
  robe: {
    flavor: 'Áo choàng vải dày, thêu chỉ bạc ở cổ tay.',
    lore: 'Mỗi nữ tu của Tro tự thêu một đường chỉ ở cổ tay áo mình. Mira vẫn còn giữ chiếc áo có đường chỉ của chị cô.',
  },
  plate: {
    flavor: 'Giáp tấm toàn thân, mặt trong có tên chủ cũ.',
    lore: 'Bộ giáp này từng thuộc về một sĩ quan giữ cổng Tây. Tên ông ta vẫn còn khắc bên trong, và người mặc nó thường cố tình không đọc.',
  },
  shadow: {
    flavor: 'Áo choàng đen mỏng, không có đường may.',
    lore: 'Vải dệt từ sợi lấy ở tầng nước, nơi ánh sáng không xuống tới. Mặc vào thì khó thấy; cởi ra thì khó tìm lại.',
  },
  holy_robe: {
    flavor: 'Áo trắng viền vàng, toả sáng rất yếu.',
    lore: 'Áo của những người đã hứa sẽ không bỏ chạy. Nó không làm bạn mạnh hơn — nó chỉ làm bạn khó bị lãng quên hơn.',
  },
};
