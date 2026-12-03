/* Old Hunter Dungeon v1.3 — Sổ tay quái vật (bestiary)
   Khoá theo id trong Data.ENEMY_BASE. Chỉ chứa nội dung chữ. */
window.Lore = window.Lore || {};
Lore.monsters = {
  goblin: {
    title: 'Lính mọn của tầng nông',
    desc: 'Sinh vật nhỏ, da xám như đá ướt, sống thành bầy và luôn đi trước một kẻ to hơn.',
    lore: [
      'Goblin không đào hang. Chúng chiếm những hang đã có chủ, rồi đổi chủ. Dân thành Tro gọi chúng là lính mọn vì chúng chưa bao giờ đánh một trận ra hồn — chúng chỉ đánh khi đông hơn.',
      'Đầu chúng rất mỏng: đó là lý do bọn chúng đội mũ da và luôn cúi thấp khi lao vào. Một đòn ngang tai thường đủ để kết thúc.',
    ],
    tactic: 'Nhắm vào đầu. Chúng yếu lửa.',
  },
  goblin_king: {
    title: 'Vua của những kẻ nhặt xương',
    desc: 'Một con goblin phình to bất thường, khoác giáp ghép từ khiên của lính đã chết.',
    lore: [
      'Không ai biết nó thành vua bằng cách nào. Những con goblin khác mang xương về cho nó, và nó mang xương đó gắn lên người mình.',
      'Lớp giáp trên ngực nó đóng băng vĩnh viễn — ký ức của mùa đông cuối cùng dưới thành. Băng vỡ thì giáp vỡ.',
    ],
    tactic: 'Đánh vào thân. Băng là điểm yếu của cả giáp lẫn chủ.',
  },
  black_goblin: {
    title: 'Bóng đen trong bóng tối',
    desc: 'Goblin đã chết một lần và bị thứ gì dưới hầm trả lại, nhưng không trả lại màu da.',
    lore: [
      'Da chúng hút ánh sáng như than ướt. Khi đứng trong góc tối, chỉ thấy hai vệt mắt đỏ và tiếng thở ngắn.',
      'Chúng săn mồi bằng cách chờ. Một kẻ đã từng chết sẽ không sợ đau — nhưng ánh sáng thánh vẫn làm chúng co lại.',
    ],
    tactic: 'Dùng item thánh. Đừng để nó ở trong bóng tối quá lâu.',
  },
  skeleton: {
    title: 'Lính gác không còn tên',
    desc: 'Bộ xương mặc giáp rỉ, vẫn đứng đúng vị trí canh gác của một đơn vị đã tan rã từ lâu.',
    lore: [
      'Đây từng là lính của thành Tro. Họ chết ở đúng chỗ được giao, và thứ dưới hầm giữ họ ở đúng chỗ đó.',
      'Chúng không tấn công kẻ đứng ngoài tầm với. Nhưng bước vào hành lang của chúng, và cả đơn vị sẽ quay đầu cùng lúc.',
    ],
    tactic: 'Thân là chỗ giòn nhất; đầu bị niêm kín. Ánh sáng thánh thiêu rụi xương khô.',
  },
  bat: {
    title: 'Tai của hầm mộ',
    desc: 'Dơi hang nhỏ, mắt mờ, nhưng tiếng dội của chúng vang khắp mọi hành lang.',
    lore: [
      'Chúng không cắn để ăn. Chúng cắn để biết vị trí của bạn, rồi kêu lên cho thứ khác biết.',
      'Cánh mỏng như giấy và dẫn điện rất tốt — một tia điện đủ để chúng rơi khỏi trần.',
    ],
    tactic: 'Nhắm chân. Điện là khắc tinh của đôi cánh mỏng.',
  },
  slime: {
    title: 'Thứ ăn dần ký ức',
    desc: 'Khối nhầy xanh đục, di chuyển chậm, để lại vệt ướt trên đá.',
    lore: [
      'Nó không tiêu hoá thịt. Nó tiêu hoá ký ức: người bị nó nuốt mất dần tên mình, rồi tên người thân, rồi lý do mình xuống đây.',
      'Phần lõi bên trong phát sáng mờ — đó là tất cả những gì nó đã ăn. Lõi rất dễ cháy.',
    ],
    tactic: 'Đốt lõi. Đừng đánh vào lớp nhầy ngoài.',
  },
  ghost: {
    title: 'Tiếng thở của tầng sâu',
    desc: 'Một hình người mờ, không chân, luôn đứng ở rìa tầm nhìn.',
    lore: [
      'Wraith không phải hồn người chết. Nó là phần ký ức còn sót lại của một nơi — một hành lang nhớ mình đã từng có người đi qua.',
      'Nó không có thân xác để đánh, chỉ có một điểm neo: ký ức về khuôn mặt mình từng có. Đó là cái đầu.',
    ],
    tactic: 'Đánh vào đầu. Thánh khắc nó; độc hoàn toàn vô dụng.',
  },
  ogre: {
    title: 'Bức tường biết đi',
    desc: 'Khối cơ cao gấp đôi người, da dày như vỏ cây, bước đi làm rung cả trần hầm.',
    lore: [
      'Ogre không săn theo bầy. Nó đi theo tiếng ồn, và hầm mộ lúc nào cũng có tiếng ồn.',
      'Đôi chân nó là phần duy nhất không được da dày che phủ — vì nó chưa bao giờ phải chạy trốn ai.',
    ],
    tactic: 'Chặt chân để giảm tốc độ. Băng làm da nó nứt.',
  },
  imp: {
    title: 'Kẻ thì thầm bên tai',
    desc: 'Sinh vật nhỏ có cánh, da đỏ, luôn nói trước khi đánh.',
    lore: [
      'Imp không giết ngay. Nó thì thầm những điều bạn muốn nghe nhất, để bạn chậm lại một nhịp — rồi nó đánh vào nhịp đó.',
      'Nó sợ nước thánh hơn sợ thép. Một câu kinh đọc đúng lúc đủ làm nó bỏ chạy.',
    ],
    tactic: 'Thánh là khắc tinh. Lửa thì nó chịu được.',
  },
  lich: {
    title: 'Người canh giữ Ấn Tro',
    desc: 'Pháp sư xương khoác áo choàng rách, đứng giữa vòng tròn đá đã mờ hết chữ.',
    lore: [
      'Trước khi thành Tro thành tro, ông ta là người giữ Ấn. Ông ta đã chọn không buông nó ra, kể cả khi tay mình chỉ còn là xương.',
      'Sức mạnh của lich chảy qua đôi tay — chính là phần cơ thể ông ta đã hy sinh cuối cùng. Chặt tay, phép của ông ta yếu đi.',
    ],
    tactic: 'Đánh tay và thân. Băng không xi nhê; thánh thì có.',
  },
};
