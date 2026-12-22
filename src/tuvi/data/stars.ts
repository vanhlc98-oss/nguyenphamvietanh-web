import type { ElementType, StarGroup, StarNature } from '../types.ts';

export type KnowledgeSource = 'toan_thu' | 'phu_nom' | 'vn' | 'both';

export interface StarProfile {
  id: string;
  name: string;
  group: StarGroup;
  element: ElementType;
  nature: StarNature;
  source: KnowledgeSource;
  /** Hán Việt / ý nghĩa lõi */
  archetype: string;
  /** Hình tượng dân gian (Phong Thần tr. 8–12) — chỉ dành cho 14 chính tinh */
  legend?: string;
  /** Tổng quan khi đứng riêng */
  summary: string;
  /** Nét nổi bật khi Miếu/Vượng/Đắc địa hoặc gặp cát tinh */
  positiveTraits: string[];
  /** Điểm cần lưu ý khi Hãm địa hoặc gặp sát tinh */
  cautions: string[];
  /** Phong thái & khí chất (diễn giải hiện đại từ Hình tính phú tr. 136–141) */
  temperament?: string;
  /** Gợi ý nghề nghiệp/vai trò phù hợp (14 chính tinh) */
  careerHints?: string[];
  /** Sao hợp / cần hội chiếu */
  goodWith?: string[];
  /** Sao cần cân bằng / lưu ý khi đi cùng */
  watchWith?: string[];
  /** Ghi chú dị bản giữa Toàn Thư & truyền thống VN */
  schoolNote?: string;
}

export interface StarPairInsight {
  id: string;
  stars: [string, string];
  title: string;
  tone: 'cat' | 'trung' | 'luu_y';
  source: KnowledgeSource;
  meaning: string;
}

export const MAJOR_STAR_PROFILES: Record<string, StarProfile> = {
  tu_vi: {
    id: 'tu_vi',
    name: 'Tử Vi',
    group: 'chinh',
    element: 'tho',
    nature: 'cat',
    source: 'both',
    archetype: 'Đế tinh · Khí chất tôn quý & điều phối',
    legend: 'Bá Ấp Khảo (tượng trưng cho sự thanh nhã, tôn quý và phẩm giá).',
    summary: 'Chủ tinh đứng đầu 14 chính tinh, đại diện cho khả năng lãnh đạo, tầm nhìn bao quát, tự trọng cao và năng lực hóa giải khó khăn khi có đội ngũ trợ lực.',
    positiveTraits: [
      'Có phong thái chững chạc, đáng tin cậy, dễ được giao trọng trách điều phối.',
      'Nhạy với bức tranh lớn, biết sắp xếp người và nguồn lực khi hội Tả Hữu, Phủ Tướng.',
      'Có khả năng tự chấn chỉnh và giữ vững vị thế qua giai đoạn nhiều biến động.',
    ],
    cautions: [
      'Thiếu Tả Hữu (cô quân) dễ cảm thấy cô đơn trên vị trí dẫn dắt, ôm đồm tự gánh.',
      'Cái tôi cao, khó hạ mình lắng nghe nếu hội nhiều sát tinh mà thiếu cát tinh.',
    ],
    temperament: 'Dáng vẻ điềm đạm, tự trọng, ăn nói chừng mực; ưa được tôn trọng và làm việc có nguyên tắc.',
    careerHints: ['Quản trị điều hành', 'Quản lý dự án cấp cao', 'Tư vấn chiến lược', 'Lĩnh vực cần uy tín cá nhân'],
    goodWith: ['Tả Phụ', 'Hữu Bật', 'Thiên Phủ', 'Thiên Tướng', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn'],
    watchWith: ['Phá Quân (tại Thìn/Tuất)', 'Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La'],
    schoolNote: 'Toàn Thư nhấn mạnh Tử Vi không có hãm địa tuyệt đối nhưng rất cần Tả Hữu đi kèm; tại Thìn/Tuất gặp Phá Quân cần lưu ý cách hành xử công bằng.',
  },
  thien_co: {
    id: 'thien_co',
    name: 'Thiên Cơ',
    group: 'chinh',
    element: 'moc',
    nature: 'cat',
    source: 'both',
    archetype: 'Thiện tinh · Trí tuệ, cơ mưu & linh hoạt',
    legend: 'Khương Thượng / Lã Vọng (tượng trưng cho trí lược, mưu kế và sự kiên nhẫn đợi thời).',
    summary: 'Sao của trí tuệ phân tích, khả năng lên kế hoạch, linh hoạt thích nghi và thiện tâm. Hợp vai trò quân sư, chuyên gia, sáng tạo hệ thống và cải tiến quy trình.',
    positiveTraits: [
      'Tư duy nhanh, logic sắc sảo, giỏi giải quyết vấn đề phức tạp bằng nhiều phương án.',
      'Thiện tâm, trọng nghĩa lý, thích tìm hiểu chiều sâu chuyên môn và triết lý sống.',
      'Dễ tạo bước ngoặt khi chủ động đổi mới công việc đúng thời điểm.',
    ],
    cautions: [
      'Dễ suy nghĩ quá nhiều, lo xa, hay đổi hướng nếu thiếu điểm neo mục tiêu.',
      'Khi gặp nhiều áp lực/sát tinh dễ căng thẳng thần kinh, mất ngủ hoặc thiếu quyết đoán.',
    ],
    temperament: 'Nhanh nhẹn, linh hoạt, ánh mắt tinh anh; phản ứng nhạy với thay đổi của môi trường.',
    careerHints: ['Công nghệ thông tin', 'Phân tích dữ liệu', 'Tư vấn & kế hoạch', 'Giáo dục & nghiên cứu', 'Kỹ thuật hệ thống'],
    goodWith: ['Thiên Lương', 'Thái Âm', 'Thiên Đồng', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Hóa Quyền'],
    watchWith: ['Cự Môn (hãm)', 'Hóa Kị', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'],
    schoolNote: 'Toàn Thư xem Thiên Cơ là "ích thọ chi tinh", đặc biệt hợp đi cặp với Thiên Lương hoặc Cự Môn tại Mão/Dậu.',
  },
  thai_duong: {
    id: 'thai_duong',
    name: 'Thái Dương',
    group: 'chinh',
    element: 'hoa',
    nature: 'cat',
    source: 'both',
    archetype: 'Quý tinh · Quang minh, nhiệt huyết & cống hiến',
    legend: 'Tỉ Can (tượng trưng cho sự ngay thẳng, sáng rõ và tinh thần bác ái).',
    summary: 'Tượng trưng cho ánh sáng ban ngày, sự minh bạch, danh tiếng, tinh thần trách nhiệm và năng lượng hướng ngoại. Mạnh nhất khi ở Dần–Ngọ (buổi sáng đến trưa).',
    positiveTraits: [
      'Sống thoáng, hào sảng, minh bạch, dễ truyền cảm hứng và tạo dựng uy tín xã hội.',
      'Rất hợp các công việc gắn với cộng đồng, truyền thông, ngoại giao, quản lý nhà nước.',
      'Nếu hội Thái Âm, Xương Khúc, Khôi Việt, Tứ Hóa tốt thường có danh tiếng bền vững.',
    ],
    cautions: [
      'Khi lạc hãm (Thân–Tý) dễ "tốn sức nhiều hơn thu về", cần chú ý nghỉ ngơi, mắt và huyết áp.',
      'Đôi khi nhiệt tình quá mức dẫn tới ôm việc hoặc thiếu kín kẽ khi cạnh tranh.',
    ],
    temperament: 'Tươi sáng, rõ ràng, nhiệt thành, giàu tinh thần bảo vệ và giúp đỡ người khác.',
    careerHints: ['Truyền thông & PR', 'Giáo dục / Diễn giả', 'Quản lý công', 'Ngoại giao & bán hàng B2B', 'Kỹ thuật năng lượng'],
    goodWith: ['Thái Âm', 'Cự Môn (miếu)', 'Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Hữu Bật', 'Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền'],
    watchWith: ['Hóa Kị', 'Cự Môn (hãm)', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'],
    schoolNote: 'Toàn Thư đặc biệt coi trọng sự tương hợp với sinh ban ngày (Dần–Mùi) khi Thái Dương sáng.',
  },
  vu_khuc: {
    id: 'vu_khuc',
    name: 'Vũ Khúc',
    group: 'chinh',
    element: 'kim',
    nature: 'cat',
    source: 'both',
    archetype: 'Tài tinh · Quả quyết, thực tế & tài chính',
    legend: 'Vũ Vương (tượng trưng cho sự cương nghị, dũng cảm và năng lực kinh tế).',
    summary: 'Chính tinh tài bạch hàng đầu, đại diện cho kỷ luật, hành động dứt khoát, tư duy tài chính – thương mại và khả năng tích lũy bền vững.',
    positiveTraits: [
      'Thực tế, nói đi đôi với làm, xử lý công việc nhanh gọn và chịu trách nhiệm rõ ràng.',
      'Có khiếu quản lý tiền bạc, dòng tiền, đầu tư, vận hành hoặc kỹ thuật chính xác.',
      'Càng trưởng thành càng vững vàng, đặc biệt khi đi cùng Thiên Phủ, Lộc Tồn, Thiên Mã.',
    ],
    cautions: [
      'Dễ bị xem là cứng rắn, thẳng thắn quá mức hoặc thiếu sự mềm mỏng trong tình cảm.',
      'Hội nhiều hao/sát tinh (Phá Quân, Không Kiếp) dễ tạo biến động tài chính lớn nếu thiếu dự phòng.',
    ],
    temperament: 'Gọn gàng, cương nghị, ý chí mạnh; ưa kết quả cụ thể hơn lời nói hoa mỹ.',
    careerHints: ['Tài chính – Kế toán', 'Ngân hàng & Đầu tư', 'Kinh doanh thương mại', 'Kỹ thuật cơ khí / phần cứng', 'Quản trị vận hành'],
    goodWith: ['Thiên Phủ', 'Thiên Tướng', 'Tham Lang', 'Lộc Tồn', 'Thiên Mã', 'Thiên Khôi', 'Thiên Việt', 'Hóa Lộc', 'Hóa Quyền'],
    watchWith: ['Phá Quân', 'Hóa Kị', 'Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La'],
    schoolNote: 'Toàn Thư có phần thận trọng với Vũ Tham đồng hành ở tuổi trẻ nhưng Phú Nôm VN đánh giá cao hậu vận ("tam thập tải phát phúc").',
  },
  thien_dong: {
    id: 'thien_dong',
    name: 'Thiên Đồng',
    group: 'chinh',
    element: 'thuy',
    nature: 'cat',
    source: 'both',
    archetype: 'Phúc tinh · Ôn hòa, sáng tạo & dễ mến',
    legend: 'Văn Vương (tượng trưng cho sự dung hòa, nhẫn nại và khéo sắp xếp).',
    summary: 'Sao chủ về phúc đức, sự lạc quan, tinh thần trẻ trung, yêu cái đẹp và khả năng hòa giải. Hợp môi trường sáng tạo, dịch vụ, chăm sóc và kết nối con người.',
    positiveTraits: [
      'Tính tình cởi mở, dễ tạo thiện cảm, biết lắng nghe và điều hòa xung đột trong nhóm.',
      'Giàu trí tưởng tượng, thích trải nghiệm mới, phù hợp sáng tạo nội dung hoặc dịch vụ.',
      'Thường gặp may mắn nhỏ đúng lúc và dễ tự gây dựng từ con số không.',
    ],
    cautions: [
      'Đôi lúc thiếu kiên trì lâu dài, dễ cả thèm chóng chán hoặc ngại va chạm mạnh.',
      'Cần kỷ luật và người đồng hành cứng cáp để biến ý tưởng thành kết quả cụ thể.',
    ],
    temperament: 'Hiền hòa, duyên dáng, thích sự thoải mái, không ưa tranh giành gay gắt.',
    careerHints: ['Sáng tạo nội dung & thiết kế', 'Dịch vụ – Du lịch – F&B', 'Chăm sóc sức khỏe / Tâm lý', 'Nhân sự & đào tạo', 'Công tác xã hội'],
    goodWith: ['Thiên Lương', 'Thái Âm', 'Thái Dương', 'Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Hữu Bật', 'Hóa Lộc'],
    watchWith: ['Cự Môn', 'Hóa Kị', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'],
    schoolNote: 'Toàn Thư gọi Thiên Đồng là phúc tinh không ngại sát tinh đơn lẻ, nhưng vẫn cần nền tảng kỷ luật rõ ràng.',
  },
  liem_trinh: {
    id: 'liem_trinh',
    name: 'Liêm Trinh',
    group: 'chinh',
    element: 'hoa',
    nature: 'trung',
    source: 'both',
    archetype: 'Thứ đào hoa · Nguyên tắc, đam mê & quyền lệnh',
    legend: 'Phí Trọng (trong sách cổ cảnh báo về mặt tính khí cực đoan, nhưng trong ứng dụng hiện đại nhấn mạnh kỷ luật và quản trị ranh giới).',
    summary: 'Sao kép vừa mang tính quy tắc/pháp chế (Quan tinh), vừa có sức hút và đam mê mạnh (Thứ đào hoa). Khi sáng sủa rất bản lĩnh, liêm chính và giỏi xử lý tình huống khó.',
    positiveTraits: [
      'Có nguyên tắc rõ ràng, chịu áp lực tốt, làm việc quyết liệt và có cá tính riêng.',
      'Giỏi ngoại giao, nắm bắt tâm lý đối phương và xử lý khủng hoảng.',
      'Hợp ngành luật, kiểm soát nội bộ, công nghệ/bảo mật, thẩm mỹ và quản trị dự án.',
    ],
    cautions: [
      'Cảm xúc khá mạnh; khi nóng vội dễ cứng nhắc hoặc vướng tranh chấp, giấy tờ pháp lý.',
      'Khi hãm địa gặp sát/hình tinh cần đặc biệt minh bạch tài chính, hợp đồng và ranh giới tình cảm.',
    ],
    temperament: 'Cá tính sắc nét, trọng danh dự, ghét sự mập mờ; có nét cuốn hút tự nhiên.',
    careerHints: ['Pháp chế – Kiểm toán – Tuân thủ', 'Quản trị dự án', 'An ninh mạng / Vận hành', 'Nghệ thuật & sáng tạo thẩm mỹ', 'Kinh doanh có kiểm soát'],
    goodWith: ['Thiên Phủ', 'Thiên Tướng', 'Văn Xương', 'Văn Khúc', 'Lộc Tồn', 'Tả Phụ', 'Hữu Bật', 'Hóa Lộc'],
    watchWith: ['Thiên Hình', 'Bạch Hổ', 'Hóa Kị', 'Phá Quân (hãm)', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh'],
    schoolNote: 'Liêm Trinh rất nhạy với sao đi kèm: gặp cát tinh hóa thanh liêm bản lĩnh; gặp sát hình kị cần đặt sự minh bạch lên hàng đầu.',
  },
  thien_phu: {
    id: 'thien_phu',
    name: 'Thiên Phủ',
    group: 'chinh',
    element: 'tho',
    nature: 'cat',
    source: 'both',
    archetype: 'Lộc khố · Ổn định, quản trị & bao dung',
    legend: 'Khương Hoàng hậu (tượng trưng cho tài năng quán xuyến, đức độ và sự trù phú).',
    summary: 'Đứng đầu chòm Nam Đẩu, chủ về kho lộc, sự an toàn, quản lý tài sản, hậu cần và khả năng giữ gìn thành quả bền vững.',
    positiveTraits: [
      'Chắc chắn, đáng tin, biết quản lý nguồn lực và giữ tiền tốt.',
      'Tâm thế điềm tĩnh, bao dung, giỏi hậu cần và duy trì sự ổn định cho tập thể.',
      'Khi hội Tử Vi, Lộc Tồn, Vũ Khúc rất thuận cho quản trị doanh nghiệp và tích lũy dài hạn.',
    ],
    cautions: [
      'Đôi khi quá thận trọng, ngại mạo hiểm nên có thể lỡ cơ hội bứt phá nhanh.',
      'Cần đề phòng sự ỷ lại vào vùng an toàn hoặc thiếu đột phá khi gặp Tuần/Triệt/Không Kiếp.',
    ],
    temperament: 'Ôn hòa, lịch sự, phong thái đĩnh đạc, thích sự chỉn chu và bền vững.',
    careerHints: ['Quản trị tài sản / Bất động sản', 'Tài chính – Ngân hàng', 'Vận hành & Chuỗi cung ứng', 'Hành chính – Quản lý cấp trung/cao'],
    goodWith: ['Tử Vi', 'Vũ Khúc', 'Thiên Tướng', 'Lộc Tồn', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc'],
    watchWith: ['Địa Không', 'Địa Kiếp', 'Tuần', 'Triệt', 'Thiên Không'],
    schoolNote: 'Toàn Thư ví Thiên Phủ là kho đầy — kỵ nhất "lộ khố" (gặp Không Kiếp/Tuần Triệt không có cứu giải), vì thế rất cần quản trị rủi ro.',
  },
  thai_am: {
    id: 'thai_am',
    name: 'Thái Âm',
    group: 'chinh',
    element: 'thuy',
    nature: 'cat',
    source: 'both',
    archetype: 'Phú tinh · Tinh tế, nội tâm & tích lũy',
    legend: 'Giả Phu nhân (tượng trưng cho sự thanh khiết, chỉn chu và tinh tế).',
    summary: 'Tượng trưng cho ánh trăng ban đêm, sự nhạy cảm nghệ thuật, chiều sâu nội tâm, năng lực tích lũy tài sản/bất động sản và sự dịu dàng trong giao tiếp.',
    positiveTraits: [
      'Quan sát tinh tế, thẩm mỹ tốt, học nhanh và giỏi lập kế hoạch đường dài.',
      'Rất mát tay với tài sản tích lũy, nhà cửa, thiết kế, nghiên cứu hoặc giáo dục.',
      'Sáng nhất ở các cung Dậu–Sửu (đêm tối trăng sáng), càng hợp người sinh ban đêm.',
    ],
    cautions: [
      'Nội tâm nhiều cảm xúc, dễ suy tư hoặc nhạy cảm trước lời nhận xét của người khác.',
      'Khi hãm địa (Dần–Ngọ) dễ thiếu tự tin hoặc cần giữ nhịp sinh hoạt/giấc ngủ điều độ.',
    ],
    temperament: 'Nhẹ nhàng, gọn gàng, sâu sắc, chuộng sự sạch sẽ và không gian yên tĩnh.',
    careerHints: ['Thiết kế & Nghệ thuật', 'Bất động sản & Tài chính cá nhân', 'Nghiên cứu & Viết lách', 'Giáo dục', 'Tư vấn khách hàng'],
    goodWith: ['Thái Dương', 'Văn Xương', 'Văn Khúc', 'Thiên Đồng', 'Lộc Tồn', 'Tả Phụ', 'Hữu Bật', 'Hóa Lộc', 'Hóa Khoa'],
    watchWith: ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Hóa Kị'],
    schoolNote: 'Toàn Thư nhấn mạnh Thái Âm cần sáng (miếu vượng hoặc được Thái Dương chiếu) mới phát huy tối đa nét phúc hậu.',
  },
  tham_lang: {
    id: 'tham_lang',
    name: 'Tham Lang',
    group: 'chinh',
    element: 'thuy',
    nature: 'trung',
    source: 'both',
    archetype: 'Đào hoa tinh · Đa tài, khát vọng & giao tiếp',
    legend: 'Đát Kỷ (biểu tượng của sức hút và mong muốn vật chất; hiện đại hóa thành năng lực thương mại, sáng tạo và giao tế).',
    summary: 'Sao của ham học hỏi, sự linh hoạt, khiếu xã giao, nghệ thuật, kinh doanh và khát khao trải nghiệm. Đứng tại tứ mộ (Thìn/Tuất/Sửu/Mùi) gặp Hỏa/Linh dễ tạo bước nhảy vọt.',
    positiveTraits: [
      'Đa tài, nhanh nhạy với xu hướng mới, dễ kết nối nhiều nhóm người khác nhau.',
      'Có sức bật mạnh mẽ về kinh doanh, đàm phán, bán hàng và sáng tạo giải trí.',
      'Khi gặp Không Vong/Tuần Triệt hoặc tiết chế đúng lúc lại thiên về chiều sâu triết lý, học thuật.',
    ],
    cautions: [
      'Dễ phân tâm vì nhiều sở thích, khó giữ kỷ luật chi tiêu hoặc bị cuốn theo cảm hứng nhất thời.',
      'Cần đặt ranh giới rõ trong các mối quan hệ và thói quen hưởng thụ.',
    ],
    temperament: 'Hoạt bát, khéo léo, cuốn hút, giàu năng lượng; thích khám phá và không ưa gò bó.',
    careerHints: ['Kinh doanh & Marketing', 'Giải trí & Truyền thông', 'Ẩm thực / Dịch vụ', 'Đàm phán thương mại', 'Thiết kế & Sáng tạo'],
    goodWith: ['Hỏa Tinh', 'Linh Tinh (tứ mộ)', 'Vũ Khúc', 'Lộc Tồn', 'Tả Phụ', 'Hữu Bật', 'Hóa Lộc', 'Hóa Quyền'],
    watchWith: ['Đào Hoa (trùng)', 'Thiên Riêu', 'Đại Hao', 'Tiểu Hao', 'Hóa Kị'],
    schoolNote: 'Toàn Thư đặc biệt ca ngợi cách "Tham Hỏa/Linh tương phùng" ở tứ mộ địa và lưu ý tiết chế hưởng thụ khi lạc hãm.',
  },
  cu_mon: {
    id: 'cu_mon',
    name: 'Cự Môn',
    group: 'chinh',
    element: 'thuy',
    nature: 'trung',
    source: 'both',
    archetype: 'Ám tinh · Ngôn ngữ, phản biện & chuyên môn sâu',
    legend: 'Mã Thiên Kim (tượng trưng cho lời nói và sự nghi vấn; khi hướng thiện trở thành tài hùng biện, phân tích và nghiên cứu).',
    summary: 'Sao của lời nói, khả năng lập luận, đào sâu chi tiết và nhìn ra điểm khuất. Hợp làm luật sư, giảng viên, phân tích, tư vấn, truyền thông hoặc kiểm định.',
    positiveTraits: [
      'Tư duy phản biện sắc bén, phát hiện nhanh lỗ hổng trong kế hoạch hoặc hợp đồng.',
      'Diễn đạt thuyết phục, giỏi thuyết trình, viết lách, đàm phán và giảng dạy.',
      'Đặc biệt sáng khi gặp Thái Dương chiếu/đồng cung hoặc tọa Tý/Ngọ hội Khoa Quyền Lộc ("ngọc ẩn trong đá").',
    ],
    cautions: [
      'Dễ thẳng lời gây hiểu lầm, đa nghi hoặc bận lòng về chuyện thị phi nhỏ.',
      'Cần luyện lắng nghe mềm mỏng và chọn môi trường giao tiếp minh bạch.',
    ],
    temperament: 'Trầm tĩnh bề ngoài nhưng đầu óc phân tích rất kỹ; thích nói chuyện có bằng chứng.',
    careerHints: ['Luật & Tư vấn pháp lý', 'Giảng dạy & Đào tạo', 'Phân tích / Kiểm toán', 'Báo chí & Nội dung chuyên sâu', 'Bán hàng tư vấn'],
    goodWith: ['Thái Dương', 'Thiên Cơ (Mão)', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Văn Xương', 'Văn Khúc', 'Lộc Tồn'],
    watchWith: ['Hóa Kị', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Quan Phù'],
    schoolNote: 'Toàn Thư khuyên Cự Môn nên dùng năng lượng cho chuyên môn/ngôn ngữ để hóa giải cảm giác "ám" (che tối).',
  },
  thien_tuong: {
    id: 'thien_tuong',
    name: 'Thiên Tướng',
    group: 'chinh',
    element: 'thuy',
    nature: 'cat',
    source: 'both',
    archetype: 'Ấn tinh · Trung thực, trắc ẩn & điều hành',
    legend: 'Văn Thái Sư (tượng trưng cho sự trung trực, tận tụy và trách nhiệm).',
    summary: 'Sao của con dấu quyền lực (Ấn), sự đàng hoàng, tinh thần hỗ trợ người khác và khả năng quản lý hành chính – đội ngũ rất tốt.',
    positiveTraits: [
      'Đáng tin cậy, ăn nói chín chắn, giàu lòng trắc ẩn và có tinh thần công bằng.',
      'Giỏi làm "cánh tay phải" chiến lược, quản lý đội nhóm, điều phối quy trình chuẩn chỉnh.',
      'Khi giáp/hội Phủ – Tướng, Xương – Khúc, Tả – Hữu dễ có uy tín cao trong ngành.',
    ],
    cautions: [
      'Dễ bị ảnh hưởng bởi môi trường hoặc sao hai bên giáp (Hình Kị giáp Ấn hay Tài Ấm giáp Ấn).',
      'Đôi khi cả nể, nhận nhiều phần việc về mình vì ngại làm người khác thất vọng.',
    ],
    temperament: 'Chỉnh tề, lịch thiệp, ngoại hình dễ tạo thiện cảm và tin cậy.',
    careerHints: ['Quản trị nhân sự / Hành chính', 'Điều phối dự án / PMO', 'Thẩm mỹ & Dịch vụ cao cấp', 'Pháp chế & Công vụ', 'Quản lý vận hành'],
    goodWith: ['Tử Vi', 'Thiên Phủ', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Lộc Tồn', 'Thiên Mã'],
    watchWith: ['Tuần', 'Triệt', 'Thiên Hình', 'Hóa Kị', 'Kình Dương', 'Đà La'],
    schoolNote: 'Phú nôm VN cho Thìn/Tuất là miếu địa của Thiên Tướng, trong khi Phú chữ Toàn Thư nhấn mạnh Tý/Ngọ/Dần/Thân (tr. 36).',
  },
  thien_luong: {
    id: 'thien_luong',
    name: 'Thiên Lương',
    group: 'chinh',
    element: 'moc',
    nature: 'cat',
    source: 'both',
    archetype: 'Ấm tinh · Che chở, đạo đức & học thuật',
    legend: 'Lý Thiên Vương (tượng trưng cho sự tổ chức, che chở và chính trực).',
    summary: 'Sao của bóng mát che chở (Ấm), lòng ngay thẳng, sự điềm đạm, tuổi thọ và thiên hướng giáo dục, y tế, tư vấn, giám sát chất lượng.',
    positiveTraits: [
      'Tư duy chín chắn, thích giúp đỡ và định hướng người đi sau, dễ làm thầy hoặc cố vấn.',
      'Có năng lực hóa giải khó khăn ("phùng hung hóa cát"), chịu được áp lực tinh thần bền bỉ.',
      'Rất hợp các lĩnh vực cần đạo đức nghề nghiệp và độ tin cậy cao.',
    ],
    cautions: [
      'Đôi lúc hơi bảo thủ, thích giảng giải hoặc khó chịu với những người làm việc cẩu thả.',
      'Không quá ưa chạy đua tiền bạc liều lĩnh — hợp tăng trưởng chắc chắn hơn lướt sóng.',
    ],
    temperament: 'Điềm đạm, chững chạc, nhân hậu, lời nói có trọng lượng và chiều sâu.',
    careerHints: ['Giáo dục & Đào tạo', 'Y tế – Sức khỏe', 'Tư vấn / Cố vấn / Giám sát', 'Bảo hiểm & An sinh', 'Nghiên cứu văn hóa'],
    goodWith: ['Thái Dương', 'Thiên Cơ', 'Thiên Đồng', 'Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Hữu Bật', 'Hóa Khoa'],
    watchWith: ['Thiên Mã (hãm)', 'Đại Hao', 'Tiểu Hao', 'Kình Dương', 'Đà La'],
    schoolNote: 'Trong Toàn Thư có chỗ chép hành Thổ (tr. 36, 128), còn nhiều sách VN xếp hành Mộc. Cả hai đều thống nhất đây là đệ nhất Ấm tinh.',
  },
  that_sat: {
    id: 'that_sat',
    name: 'Thất Sát',
    group: 'chinh',
    element: 'kim',
    nature: 'hung',
    source: 'both',
    archetype: 'Tướng tinh · Quyết liệt, tiên phong & đột phá',
    legend: 'Hoàng Phi Hổ (tượng trưng cho uy nghi, quyết đoán và tinh thần xông pha).',
    summary: 'Sao của tinh thần chiến binh, dám nghĩ dám làm, độc lập và bản lĩnh mở đường mới. Gặp Tử Vi hóa thành quyền uy; gặp sát tinh cần kiểm soát sự nóng vội.',
    positiveTraits: [
      'Chịu áp lực cực tốt, quyết đoán trong khoảnh khắc quan trọng, không ngại việc khó.',
      'Hợp khởi nghiệp, mở thị trường mới, tái cấu trúc, kỹ thuật chuyên sâu hoặc quản trị vận hành.',
      'Thẳng thắn, trọng chữ tín, đã cam kết thường đi tới cùng.',
    ],
    cautions: [
      'Tính cách đôi khi lạnh, ít chia sẻ cảm xúc nên dễ tạo cảm giác xa cách.',
      'Nóng vội dễ gây tổn hao sức khỏe hoặc va chạm trực diện không cần thiết.',
    ],
    temperament: 'Mạnh mẽ, ánh nhìn sắc, hành động nhanh và dứt khoát; không thích vòng vo.',
    careerHints: ['Khởi nghiệp & Mở thị trường', 'Quản lý khủng hoảng / Tái cấu trúc', 'Kỹ thuật & Công nghiệp', 'Logistics & Sản xuất', 'Thể thao / An ninh'],
    goodWith: ['Tử Vi', 'Thiên Phủ (đối chiếu)', 'Văn Xương', 'Văn Khúc', 'Khôi Việt', 'Lộc Tồn', 'Hóa Quyền'],
    watchWith: ['Liêm Trinh (hãm)', 'Thiên Hình', 'Kình Dương', 'Đà La', 'Hóa Kị', 'Địa Không', 'Địa Kiếp'],
    schoolNote: 'Toàn Thư có dị bản về vị trí hãm địa của Thất Sát (tr. 39); khi được Tử Vi, Lộc Tồn hoặc Khôi Việt chế hóa sẽ phát uy rất đẹp.',
  },
  pha_quan: {
    id: 'pha_quan',
    name: 'Phá Quân',
    group: 'chinh',
    element: 'thuy',
    nature: 'hung',
    source: 'both',
    archetype: 'Hao tinh · Đổi mới, phá cũ lập mới & sáng tạo',
    legend: 'Trụ Vương (tượng trưng cho sức mạnh phá vỡ cấu trúc cũ; hiện đại hóa thành năng lực đổi mới và tái tạo).',
    summary: 'Sao tiên phong trong việc "phá cũ xây mới", sáng tạo đột phá, không chấp nhận lối mòn. Phù hợp với đổi mới sáng tạo, xây dựng từ đầu, R&D hoặc chuyển đổi mô hình.',
    positiveTraits: [
      'Sáng tạo mạnh, dũng cảm thay đổi điều đã cũ kỹ, chịu khó học qua trải nghiệm thực tế.',
      'Tại Tý/Ngọ gặp Khoa/Quyền/Lộc, Xương/Khúc, Tả/Hữu rất nổi bật về năng lực cải tổ.',
      'Có sức chịu đựng cao khi tự tay gây dựng sự nghiệp.',
    ],
    cautions: [
      'Dễ làm việc "vung tay quá trán" hoặc thay đổi quá nhanh khiến tài chính/quan hệ biến động.',
      'Cần kế hoạch dự phòng, người quản trị tài chính đi cùng để giữ thành quả.',
    ],
    temperament: 'Cá tính độc lập, thẳng tính, ưa thử nghiệm cái mới và không thích bị kiểm soát.',
    careerHints: ['Đổi mới sáng tạo / R&D', 'Chuyển đổi số / Tái cấu trúc', 'Xây dựng & Kiến trúc', 'Kinh doanh sản phẩm mới', 'Nghệ thuật ứng dụng'],
    goodWith: ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Văn Xương', 'Tả Phụ', 'Hữu Bật', 'Lộc Tồn', 'Thiên Lương'],
    watchWith: ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Đại Hao', 'Tiểu Hao'],
    schoolNote: 'Phú chữ Toàn Thư đánh giá Phá Quân khá khắt khe, nhưng Phú Nôm VN mở rộng nhiều trường hợp tích cực khi gặp Khoa/Tuần hoặc đóng Tý/Ngọ.',
  },
};

export const MINOR_STAR_PROFILES: Record<string, StarProfile> = {
  // Lục Cát
  van_xuong: {
    id: 'van_xuong', name: 'Văn Xương', group: 'cat', element: 'kim', nature: 'cat', source: 'both',
    archetype: 'Văn tinh · Học thuật, văn bản & thi cử',
    summary: 'Hỗ trợ học vấn chính quy, bằng cấp, viết lách, tư duy mạch lạc và khả năng diễn đạt rõ ràng.',
    positiveTraits: ['Chữ nghĩa sáng sủa, dễ đạt thành tích học tập và chứng chỉ.', 'Giúp giảm nét thô ráp của các chính tinh hành động.'],
    cautions: ['Gặp Hóa Kị cần kiểm tra kỹ hợp đồng, văn bản và deadline thi cử.'],
  },
  van_khuc: {
    id: 'van_khuc', name: 'Văn Khúc', group: 'cat', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Văn tinh · Tài hoa, nghệ thuật & ăn nói',
    summary: 'Chủ về năng khiếu nghệ thuật, âm nhạc, ngôn ngữ linh hoạt, sức hút giao tiếp và tư duy sáng tạo.',
    positiveTraits: ['Lanh lợi, khéo ứng biến, có gu thẩm mỹ và cảm xúc tinh tế.'],
    cautions: ['Gặp Hóa Kị dễ nói nhanh hơn nghĩ hoặc nảy sinh hiểu lầm qua lời nói.'],
  },
  ta_phu: {
    id: 'ta_phu', name: 'Tả Phụ', group: 'cat', element: 'tho', nature: 'cat', source: 'both',
    archetype: 'Trợ tinh · Đồng đội, nguồn lực & hỗ trợ',
    summary: 'Tượng trưng cho người trợ lực, tinh thần làm việc nhóm, sự nâng đỡ của đồng nghiệp và cấp dưới.',
    positiveTraits: ['Dễ gặp cộng sự tốt, phò tá cực mạnh cho Tử Vi và Thiên Phủ.'],
    cautions: ['Ở cung Phu Thê nên chú trọng giao tiếp rõ ràng, tránh người thứ ba xen vào câu chuyện.'],
  },
  huu_bat: {
    id: 'huu_bat', name: 'Hữu Bật', group: 'cat', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Trợ tinh · Mưu lược, linh hoạt & phối hợp',
    summary: 'Hỗ trợ tổ chức, xoay xở khéo léo và thu hút nguồn lực bên ngoài khi cần.',
    positiveTraits: ['Tư duy mở, dễ thích nghi, nâng tầm lãnh đạo khi hội Tả Phụ.'],
    cautions: ['Cần giữ ranh giới rõ trong tình cảm và hợp tác để tránh phát sinh rối rắm.'],
  },
  thien_khoi: {
    id: 'thien_khoi', name: 'Thiên Khôi', group: 'cat', element: 'hoa', nature: 'cat', source: 'both',
    archetype: 'Quý nhân · Cơ hội dẫn dắt & người nâng đỡ',
    summary: 'Đại diện cho quý nhân lộ diện, tinh thần tự trọng, cơ hội học hỏi và được cấp trên tin tưởng.',
    positiveTraits: ['Thường có người chỉ đường đúng lúc, hợp vai trò đầu tàu/tiên phong.'],
    cautions: ['Đôi khi tự ái cao, ngại nhờ vả khi gặp chuyện khó.'],
  },
  thien_viet: {
    id: 'thien_viet', name: 'Thiên Việt', group: 'cat', element: 'hoa', nature: 'cat', source: 'both',
    archetype: 'Quý nhân · Trợ lực thầm lặng & duyên may',
    summary: 'Đại diện cho quý nhân giúp đỡ âm thầm, cơ hội bất ngờ và nhân duyên tốt trong công việc.',
    positiveTraits: ['Dễ được giới thiệu cơ hội mới, giảm nhẹ căng thẳng khi gặp thử thách.'],
    cautions: ['Gặp nhiều sát tinh thì nên chủ động nỗ lực thay vì chờ vận may.'],
  },

  // Lục Sát
  kinh_duong: {
    id: 'kinh_duong', name: 'Kình Dương', group: 'sat', element: 'kim', nature: 'hung', source: 'both',
    archetype: 'Cương tinh · Quả quyết, tốc độ & va chạm',
    summary: 'Năng lượng sắc bén, quyết liệt, dám đối đầu. Miếu địa ở tứ mộ (Thìn/Tuất/Sửu/Mùi) giúp bứt phá mạnh.',
    positiveTraits: ['Bản lĩnh, phản ứng nhanh, hợp ngành kỹ thuật/cạnh tranh cao/thể thao.'],
    cautions: ['Dễ nóng nảy, nói thẳng gây mất lòng, cần chú ý an toàn khi đi lại và thao tác dụng cụ.'],
  },
  da_la: {
    id: 'da_la', name: 'Đà La', group: 'sat', element: 'kim', nature: 'hung', source: 'both',
    archetype: 'Cố tinh · Kiên trì, chiều sâu & trì trệ',
    summary: 'Chủ về sự chậm rãi, suy tính kỹ, bám mục tiêu dai dẳng nhưng đôi khi dễ dây dưa hoặc do dự.',
    positiveTraits: ['Miếu địa ở tứ mộ giúp đào sâu nghiên cứu, bền bỉ theo đuổi việc khó.'],
    cautions: ['Dễ vướng chuyện kéo dài không dứt, cần tập chốt quyết định dứt khoát.'],
  },
  hoa_tinh: {
    id: 'hoa_tinh', name: 'Hỏa Tinh', group: 'sat', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Động tinh · Bùng nổ, nhiệt huyết & tốc độ',
    summary: 'Tạo xung lực bùng phát nhanh. Gặp Tham Lang ở tứ mộ dễ "hoạnh phát" cơ hội nghề nghiệp/tài chính.',
    positiveTraits: ['Nhạy bén, hành động táo bạo, dễ chớp thời cơ ngắn hạn.'],
    cautions: ['Dễ bốc đồng, nóng tính, chú ý an toàn điện lửa và cân bằng cảm xúc.'],
  },
  linh_tinh: {
    id: 'linh_tinh', name: 'Linh Tinh', group: 'sat', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Âm hỏa · Bền bỉ, tập trung & áp lực nội tâm',
    summary: 'Ngọn lửa âm ỉ, kiên trì, chịu đựng tốt nhưng hay giữ căng thẳng bên trong.',
    positiveTraits: ['Tập trung sâu, hợp kỹ năng tinh xảo và đi cùng Tham Lang ở tứ mộ.'],
    cautions: ['Dễ tích tụ stress rồi bộc phát đột ngột, cần thói quen xả áp lành mạnh.'],
  },
  dia_khong: {
    id: 'dia_khong', name: 'Địa Không', group: 'sat', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Biến tinh · Tư duy đột phá & tính bất ngờ',
    summary: 'Đại diện cho sự đổi chiều nhanh, tư duy ngược dòng và các kế hoạch không đi theo đường thẳng.',
    positiveTraits: ['Sáng tạo lạ, hợp công nghệ mới, chiến lược phi truyền thống, nghệ thuật/triết học.'],
    cautions: ['Dễ hụt hẫng kỳ vọng hoặc biến động tiền bạc — nên có quỹ dự phòng rõ ràng.'],
  },
  dia_kiep: {
    id: 'dia_kiep', name: 'Địa Kiếp', group: 'sat', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Biến tinh · Táo bạo, thử thách & bứt phá',
    summary: 'Mang năng lượng "đến nhanh đi nhanh", tạo áp lực buộc người ta phải linh hoạt và thực tế hơn.',
    positiveTraits: ['Dám thử nghiệm mô hình mới, phản xạ tốt khi có sự cố ngoài dự kiến.'],
    cautions: ['Tránh đầu tư tất tay hoặc quyết định lớn theo cảm xúc nhất thời.'],
  },

  // Lộc Tồn & Thiên Mã
  loc_ton: {
    id: 'loc_ton', name: 'Lộc Tồn', group: 'loc_ton', element: 'tho', nature: 'cat', source: 'both',
    archetype: 'Tài tinh · Tích lũy, bền vững & thận trọng',
    summary: 'Nguồn lộc thiên về giữ gìn, ổn định, có tính tiết kiệm và tích góp vững chắc theo thời gian.',
    positiveTraits: ['Tài chính có nền móng, tăng khả năng giải khó khi đi cùng chính tinh tốt.'],
    cautions: ['Đứng giữa Kình–Đà nên đôi lúc dè dặt, cần chia sẻ và tin tưởng đúng người.'],
  },
  thien_ma: {
    id: 'thien_ma', name: 'Thiên Mã', group: 'phu', element: 'hoa', nature: 'cat', source: 'both',
    archetype: 'Động tinh · Dịch chuyển, chủ động & vươn xa',
    summary: 'Biểu tượng của việc đi lại, thay đổi môi trường, công tác xa, giao thương và tự lực vươn lên.',
    positiveTraits: ['Rất đẹp khi đi với Lộc Tồn/Hóa Lộc (Lộc Mã giao trì), năng động và nhanh nhạy.'],
    cautions: ['Gặp Tuần/Triệt/Không/Đà dễ vất vả di chuyển mà hiệu quả chưa tương xứng.'],
  },

  // Tứ Hóa (hiển thị chú giải kèm theo)
  hoa_loc: {
    id: 'hoa_loc', name: 'Hóa Lộc', group: 'hoa', element: 'moc', nature: 'cat', source: 'both',
    archetype: 'Nhân duyên & dòng chảy tài lộc',
    summary: 'Mở rộng cơ hội tài chính, sự thuận lợi trong giao tiếp và niềm vui với việc đang làm.',
    positiveTraits: ['Dễ hút nguồn lực, khách hàng và cơ hội hợp tác.'],
    cautions: ['Tránh chủ quan chi tiêu phóng tay khi dòng tiền đang thuận.'],
  },
  hoa_quyen: {
    id: 'hoa_quyen', name: 'Hóa Quyền', group: 'hoa', element: 'moc', nature: 'cat', source: 'both',
    archetype: 'Chủ động, năng lực & tầm ảnh hưởng',
    summary: 'Tăng tinh thần làm chủ, năng lực thực thi và tiếng nói trong tập thể.',
    positiveTraits: ['Dám nhận trách nhiệm, dễ thăng tiến nhờ năng lực thực chất.'],
    cautions: ['Dễ trở nên kiểm soát hoặc áp đặt nếu thiếu lắng nghe.'],
  },
  hoa_khoa: {
    id: 'hoa_khoa', name: 'Hóa Khoa', group: 'hoa', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Tri thức, uy tín & giải nguy',
    summary: 'Tăng sự sáng suốt, danh tiếng chuyên môn, khả năng học hỏi và giải quyết rắc rối êm đẹp.',
    positiveTraits: ['Đệ nhất giải thần nhẹ nhàng, giúp vượt khó bằng tri thức và uy tín.'],
    cautions: ['Đôi khi quá cầu toàn hình ảnh nên quyết định chậm.'],
  },
  hoa_ky: {
    id: 'hoa_ky', name: 'Hóa Kị', group: 'hoa', element: 'thuy', nature: 'hung', source: 'both',
    archetype: 'Tập trung, trắc trở & kiểm chứng',
    summary: 'Chỉ ra nơi dễ gặp hiểu lầm, áp lực hoặc điểm cần chú tâm đặc biệt — đồng thời cũng tạo sự đào sâu kỹ lưỡng.',
    positiveTraits: ['Gặp đúng cung Tài/Điền hoặc Hóa Quyền giúp giữ của và đào sâu chuyên môn.'],
    cautions: ['Dễ vướng tranh luận, trục trặc giấy tờ hoặc tự tạo áp lực tâm lý.'],
    schoolNote: 'Toàn Thư đánh giá Hóa Kị khá nghiêm, trong khi Phú Nôm VN phân biệt rõ khi đắc địa/nhập đúng cung (tr. 49–50).',
  },

  // Đào Hồng – Long Phượng – Thai Tọa – Quang Quý – Đức
  dao_hoa: {
    id: 'dao_hoa', name: 'Đào Hoa', group: 'phu', element: 'moc', nature: 'trung', source: 'vn',
    archetype: 'Duyên dáng, thẩm mỹ & sức hút',
    summary: 'Tăng sức hút cá nhân, khiếu nghệ thuật, sự nhanh nhạy trong kết nối xã hội và tình cảm.',
    positiveTraits: ['Lợi cho ngành sáng tạo, truyền thông, bán hàng, ngoại giao.'],
    cautions: ['Cần giữ ranh giới rõ ràng trong quan hệ tình cảm và chi tiêu hình ảnh.'],
  },
  hong_loan: {
    id: 'hong_loan', name: 'Hồng Loan', group: 'phu', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Hỉ khí, duyên lành & tinh tế',
    summary: 'Mang lại sự duyên dáng, niềm vui, thiện cảm và tin vui trong quan hệ hợp tác/tình cảm.',
    positiveTraits: ['Gặp cát tinh rất đẹp cho nhân duyên, hình ảnh cá nhân và thẩm mỹ.'],
    cautions: ['Dễ đa cảm hoặc nặng lòng với chuyện tình cảm nếu gặp sát tinh.'],
  },
  thien_hi: {
    id: 'thien_hi', name: 'Thiên Hỉ', group: 'phu', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Vui vẻ, lạc quan & duyên giao tiếp',
    summary: 'Chủ về tin vui, tinh thần tích cực và nụ cười dễ tạo thiện cảm.',
    positiveTraits: ['Giúp nhẹ bớt áp lực khi gặp năm/hạn nhiều việc.'],
    cautions: ['Đôi khi lạc quan quá mức, cần soát kỹ chi tiết trước khi cam kết.'],
  },
  long_tri: {
    id: 'long_tri', name: 'Long Trì', group: 'phu', element: 'thuy', nature: 'cat', source: 'both',
    archetype: 'Thanh quý, học thức & tinh xảo',
    summary: 'Góp phần tạo phong thái lịch sự, chỉn chu, có duyên với nơi ở/công việc tốt.',
    positiveTraits: ['Đẹp khi hội Phượng Các, Hoa Cái, Bạch Hổ (bộ Tứ Linh).'],
    cautions: ['Ít tác động khi đứng một mình, chủ yếu phụ họa.'],
  },
  phuong_cac: {
    id: 'phuong_cac', name: 'Phượng Các', group: 'phu', element: 'tho', nature: 'cat', source: 'both',
    archetype: 'Đài các, thẩm mỹ & uy tín',
    summary: 'Tăng nét trang nhã, khiếu thưởng thức nghệ thuật và khả năng giao tế lịch sự.',
    positiveTraits: ['Kết hợp với Long Trì, Giải Thần giúp nhẹ bớt vướng mắc.'],
    cautions: ['Chỉ là phụ tinh bổ trợ, cần xem kèm chính tinh.'],
  },
  tam_thai: {
    id: 'tam_thai', name: 'Tam Thai', group: 'phu', element: 'tho', nature: 'cat', source: 'both',
    archetype: 'Trật tự, danh vị & vững vàng',
    summary: 'Bổ trợ cho tinh thần trách nhiệm, sự chỉn chu và thuận lợi học hành/công danh.',
    positiveTraits: ['Hội Bát Tọa, Tả Hữu, Xương Khúc tăng uy tín cá nhân.'],
    cautions: ['Thích sự ổn định, đôi lúc hơi câu nệ hình thức.'],
  },
  bat_toa: {
    id: 'bat_toa', name: 'Bát Tọa', group: 'phu', element: 'tho', nature: 'cat', source: 'both',
    archetype: 'Đĩnh đạc, nền nếp & tin cậy',
    summary: 'Đồng bộ với Tam Thai, chủ về sự yên ổn, tự trọng và cảm giác có vị thế trong tập thể.',
    positiveTraits: ['Giúp củng cố độ bền cho cung Mệnh/Quan/Điền.'],
    cautions: ['Không nên ỷ lại vào vị thế sẵn có.'],
  },
  an_quang: {
    id: 'an_quang', name: 'Ân Quang', group: 'phu', element: 'moc', nature: 'cat', source: 'vn',
    archetype: 'Tình nghĩa, thiện tâm & nâng đỡ',
    summary: 'Thể hiện sự trân trọng ân nghĩa, dễ gặp sự cảm thông và giúp đỡ chân thành.',
    positiveTraits: ['Làm mềm tính chất căng thẳng của sát tinh nhẹ.'],
    cautions: ['Tránh cả nể quá mức trong chuyện tiền bạc/cam kết.'],
  },
  thien_quy: {
    id: 'thien_quy', name: 'Thiên Quý', group: 'phu', element: 'tho', nature: 'cat', source: 'vn',
    archetype: 'Quý trọng, lòng tin & phúc khí',
    summary: 'Đi đôi với Ân Quang, chủ về uy tín đạo đức và sự tín nhiệm lâu dài.',
    positiveTraits: ['Tốt cho quan hệ thầy–trò, đồng nghiệp và gia đình.'],
    cautions: ['Chỉ phát huy rõ khi đi kèm cát tinh/chính tinh vững.'],
  },
  hoa_cai: {
    id: 'hoa_cai', name: 'Hoa Cái', group: 'phu', element: 'kim', nature: 'cat', source: 'vn',
    archetype: 'Tự tôn, thẩm mỹ & chiều sâu tâm linh',
    summary: 'Thích sự tinh tế, độc lập, có cá tính riêng và đôi khi quan tâm đến triết học/văn hóa.',
    positiveTraits: ['Thuộc bộ Tứ Linh (Long Phượng Cái Hổ), tăng khí chất tự tin.'],
    cautions: ['Đôi khi hơi giữ khoảng cách hoặc khó tính trong chọn bạn/môi trường.'],
  },
  thien_hinh: {
    id: 'thien_hinh', name: 'Thiên Hình', group: 'phu', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Kỷ luật, nguyên tắc & ranh giới pháp lý',
    summary: 'Đại diện cho kỷ luật, quy chuẩn, kiểm tra, luật pháp và sự nghiêm khắc.',
    positiveTraits: ['Đắc địa (Dần/Thân/Mão/Dậu) rất hợp ngành luật, y khoa, kiểm định, quản trị rủi ro.'],
    cautions: ['Cần lưu ý an toàn va chạm, giấy tờ hợp đồng và cách phản biện tránh quá gay gắt.'],
  },
  thien_rieu: {
    id: 'thien_rieu', name: 'Thiên Riêu', group: 'phu', element: 'thuy', nature: 'hung', source: 'both',
    archetype: 'Nhạy cảm, trực giác & mê say',
    summary: 'Tăng trí tưởng tượng, trực giác và sức hút nhưng cũng dễ khiến người ta bị cuốn theo cảm xúc.',
    positiveTraits: ['Hợp lĩnh vực sáng tạo, nghệ thuật, tâm lý học, nghiên cứu huyền học.'],
    cautions: ['Giữ tỉnh táo trước cảm hứng nhất thời và các lời hứa thiếu kiểm chứng.'],
  },
  thien_y: {
    id: 'thien_y', name: 'Thiên Y', group: 'phu', element: 'thuy', nature: 'cat', source: 'vn',
    archetype: 'Chăm sóc, hồi phục & y lý',
    summary: 'Hỗ trợ sức khỏe, hồi phục và thiên hướng chăm sóc, tư vấn hoặc y dược.',
    positiveTraits: ['Đi cùng Thiên Lương, Bác Sĩ rất đẹp cho người làm ngành sức khỏe/giáo dục.'],
    cautions: ['Chú ý vệ sinh cá nhân và chế độ sinh hoạt điều độ.'],
  },
  thien_khoc: {
    id: 'thien_khoc', name: 'Thiên Khốc', group: 'phu', element: 'thuy', nature: 'hung', source: 'both',
    archetype: 'Trăn trở, nhạy cảm & biểu đạt',
    summary: 'Gợi tâm thế hay suy nghĩ, dễ xúc động nhưng khi đắc địa lại có tài hùng biện, giọng nói truyền cảm.',
    positiveTraits: ['Hội Thiên Mã, Điếu Khách rất hợp diễn thuyết, truyền thông, viết lách cảm xúc.'],
    cautions: ['Dễ bị tụt năng lượng bởi chuyện buồn nhỏ; cần giữ kết nối tích cực.'],
  },
  thien_hu: {
    id: 'thien_hu', name: 'Thiên Hư', group: 'phu', element: 'thuy', nature: 'hung', source: 'both',
    archetype: 'Lo âu, hao tán & khoảng trống',
    summary: 'Đi đôi với Thiên Khốc, nhắc nhở kiểm chứng thực chất thay vì kỳ vọng vào bề nổi.',
    positiveTraits: ['Thúc đẩy tư duy phản biện, cẩn trọng trước lời hứa chưa rõ căn cứ.'],
    cautions: ['Cần chú ý sức khỏe tinh thần, tránh suy diễn tiêu cực.'],
  },
  co_than: {
    id: 'co_than', name: 'Cô Thần', group: 'phu', element: 'tho', nature: 'hung', source: 'vn',
    archetype: 'Độc lập, tự chủ & riêng tư',
    summary: 'Ưa không gian riêng, tự lập sớm, đôi lúc khó mở lòng hết với người xung quanh.',
    positiveTraits: ['Giúp tập trung cao cho nghiên cứu, sáng tạo độc lập và giữ tiền ở Tài/Điền.'],
    cautions: ['Cần chủ động chia sẻ nhiều hơn trong gia đình và tình cảm.'],
  },
  qua_tu: {
    id: 'qua_tu', name: 'Quả Tú', group: 'phu', element: 'tho', nature: 'hung', source: 'vn',
    archetype: 'Kín đáo, tiết chế & giữ gìn',
    summary: 'Đi đôi với Cô Thần, chủ về sự thận trọng, ít chạy theo số đông và giữ gìn tài sản/riêng tư.',
    positiveTraits: ['Rất hợp công việc cần chiều sâu, giữ bí mật và kỷ luật cá nhân.'],
    cautions: ['Tránh khép mình quá lâu khi cần sự đồng hành từ người thân.'],
  },
  thai_tue: {
    id: 'thai_tue', name: 'Thái Tuế', group: 'thai_tue', element: 'hoa', nature: 'trung', source: 'both',
    archetype: 'Chính danh, lý lẽ & trách nhiệm',
    summary: 'Biểu trưng cho chuẩn mực, luật lệ, sự thẳng thắn và nhu cầu sống có lý tưởng rõ ràng.',
    positiveTraits: ['Giỏi lập luận, trọng lẽ phải, hợp công việc liên quan pháp lý, quản lý, giáo dục.'],
    cautions: ['Dễ bị cho là hơi cứng hoặc khắt khe nếu thiếu mềm dẻo trong giao tiếp.'],
  },
  tang_mon: {
    id: 'tang_mon', name: 'Tang Môn', group: 'thai_tue', element: 'moc', nature: 'hung', source: 'both',
    archetype: 'Trách nhiệm, lo toan & suy tư',
    summary: 'Gợi tâm lý gánh vác, hay lo trước cho gia đình/công việc; cũng tạo chiều sâu cảm nhận.',
    positiveTraits: ['Chu đáo, biết chuẩn bị dự phòng cho tình huống khó.'],
    cautions: ['Không nên ôm mọi nỗi lo một mình; cần chia sẻ và nghỉ ngơi đúng lúc.'],
  },
  bach_ho: {
    id: 'bach_ho', name: 'Bạch Hổ', group: 'thai_tue', element: 'kim', nature: 'hung', source: 'both',
    archetype: 'Bản lĩnh, ý chí & nghị lực',
    summary: 'Chủ về sức bền tinh thần, khả năng vượt khó và phong thái quyết liệt khi cần.',
    positiveTraits: ['Rất đẹp khi đi với Tấu Thư, Long Phượng Hoa Cái (Tứ Linh).'],
    cautions: ['Chú ý căng thẳng thể chất, xương khớp và tránh làm việc quá sức.'],
  },
  dieu_khach: {
    id: 'dieu_khach', name: 'Điếu Khách', group: 'thai_tue', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Hoạt ngôn, giao thiệp & dịch chuyển',
    summary: 'Ưa giao lưu, có tài kể chuyện/trình bày nhưng dễ chi tiêu theo cảm hứng.',
    positiveTraits: ['Hội Thiên Mã, Thiên Khốc giúp tăng sức thuyết phục khi thuyết trình.'],
    cautions: ['Kiểm soát chi tiêu xã giao và tránh các trò mang tính may rủi.'],
  },
  quan_phu: {
    id: 'quan_phu', name: 'Quan Phù', group: 'thai_tue', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Tranh luận, lý sự & giấy tờ',
    summary: 'Chú ý tới lý lẽ, hợp đồng, thủ tục và sự minh bạch khi làm việc với cơ quan/đối tác.',
    positiveTraits: ['Cẩn trọng, logic, biết bảo vệ quyền lợi bằng chứng cứ.'],
    cautions: ['Tránh tranh cãi vô ích chuyện nhỏ; đọc kỹ điều khoản trước khi ký.'],
  },
  dai_hao: {
    id: 'dai_hao', name: 'Đại Hao', group: 'loc_ton', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Lưu thông, đổi mới & chi tiêu lớn',
    summary: 'Chủ về sự luân chuyển mạnh — ở Mão/Dậu (Song Hao) lại có lợi cho thương mại, dòng tiền xoay vòng.',
    positiveTraits: ['Hào phóng, dám đầu tư học hỏi và thay đổi để lớn lên.'],
    cautions: ['Cần quản lý ngân sách chặt, tránh mua sắm/đầu tư quá khả năng.'],
  },
  tieu_hao: {
    id: 'tieu_hao', name: 'Tiểu Hao', group: 'loc_ton', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Chi tiêu linh hoạt & biến đổi nhỏ',
    summary: 'Đi đôi với Đại Hao tạo thành cặp Song Hao — tượng trưng cho dòng chảy ra vào thường xuyên.',
    positiveTraits: ['Không bị ứ đọng ý tưởng, nhanh thích nghi với môi trường mới.'],
    cautions: ['Tập ghi chép các khoản chi nhỏ định kỳ để giữ tích lũy.'],
  },
  thien_khong: {
    id: 'thien_khong', name: 'Thiên Không', group: 'phu', element: 'hoa', nature: 'hung', source: 'both',
    archetype: 'Buông bỏ, nhạy bén & thức tỉnh',
    summary: 'Cho khả năng nhìn nhanh bản chất sự việc, không quá bám chấp nhưng cần tránh kỳ vọng ảo.',
    positiveTraits: ['Sáng tạo, thông minh nhanh, hợp học thuật và tư duy chiến lược.'],
    cautions: ['Tránh làm liều khi thắng lớn; giữ kế hoạch tài chính an toàn.'],
  },
  tu_tuan: {
    id: 'tu_tuan', name: 'Tuần Trung Không Vong', group: 'phu', element: 'hoa', nature: 'trung', source: 'vn',
    archetype: 'Điều tiết, chậm chắc & bao bọc',
    summary: 'Giảm nhẹ xung lực (cả cát lẫn sát tinh), thiên về ảnh hưởng kéo dài từ từ, giúp "hãm nóng" và buộc rèn nền móng.',
    positiveTraits: ['Giúp làm dịu hung/sát tinh nặng; ở cung hãm đôi khi mở ra hướng đi bất ngờ.'],
    cautions: ['Với cung sáng/tốt thường khiến thành quả đến chậm hơn một nhịp nhưng chắc hơn.'],
  },
  tu_triet: {
    id: 'tu_triet', name: 'Triệt Lộ Không Vong', group: 'phu', element: 'kim', nature: 'trung', source: 'vn',
    archetype: 'Ngắt mạch, sàng lọc & chuyển hướng',
    summary: 'Tác động rõ hơn ở giai đoạn đầu đời/tiền vận (trước ~30–35 tuổi), buộc thay đổi lối đi cũ để tìm đường phù hợp hơn.',
    positiveTraits: ['Chặn bớt sát tinh xung phá; hợp người tự lực, đổi nghề hoặc khởi nghiệp lại vững hơn.'],
    cautions: ['Giai đoạn đầu có thể hay gặp bước ngoặt bất ngờ, cần kiên nhẫn tích lũy kỹ năng.'],
  },
};

export const STAR_PAIR_INSIGHTS: readonly StarPairInsight[] = [
  {
    id: 'pair_tu_phu', stars: ['tu_vi', 'thien_phu'], title: 'Tử Vi – Thiên Phủ (Tử Phủ đồng cung/hội)', tone: 'cat', source: 'both',
    meaning: 'Kết hợp giữa tầm nhìn điều hành (Tử Vi) và khả năng giữ gìn nguồn lực (Thiên Phủ), rất thuận cho quản trị, tài chính và xây dựng uy tín lâu dài.',
  },
  {
    id: 'pair_tu_tuong', stars: ['tu_vi', 'thien_tuong'], title: 'Tử Vi – Thiên Tướng', tone: 'cat', source: 'both',
    meaning: 'Lãnh đạo có nguyên tắc và sự công tâm; dễ được giao vị trí điều phối, đại diện hoặc quản lý đội nhóm lớn.',
  },
  {
    id: 'pair_tu_sat', stars: ['tu_vi', 'that_sat'], title: 'Tử Vi – Thất Sát (Hóa Sát vi Quyền)', tone: 'cat', source: 'both',
    meaning: 'Tư duy chiến lược chế ngự tính nóng vội của Thất Sát, tạo bản lĩnh lãnh đạo quyết đoán, hợp khởi nghiệp hoặc tái cấu trúc.',
  },
  {
    id: 'pair_tu_pha', stars: ['tu_vi', 'pha_quan'], title: 'Tử Vi – Phá Quân', tone: 'trung', source: 'both',
    meaning: 'Ưa cải tổ, đổi mới mạnh mẽ; rất cần Tả Hữu, cát tinh và kỷ luật đạo đức nghề nghiệp để thành quả bền vững.',
  },
  {
    id: 'pair_cu_nhat', stars: ['cu_mon', 'thai_duong'], title: 'Cự Môn – Thái Dương (Cự Nhật)', tone: 'cat', source: 'both',
    meaning: 'Ánh sáng Thái Dương làm sáng tỏ chiều sâu phân tích của Cự Môn — thuận cho truyền thông, giảng dạy, luật, đối ngoại và thương hiệu cá nhân.',
  },
  {
    id: 'pair_co_luong', stars: ['thien_co', 'thien_luong'], title: 'Thiên Cơ – Thiên Lương (Cơ Lương)', tone: 'cat', source: 'both',
    meaning: 'Cặp sao trí tuệ – đạo đức; rất hợp làm chuyên gia, cố vấn, giáo dục, nghiên cứu hoặc hoạch định chiến lược.',
  },
  {
    id: 'pair_dong_luong', stars: ['thien_dong', 'thien_luong'], title: 'Thiên Đồng – Thiên Lương', tone: 'cat', source: 'both',
    meaning: 'Nhân hậu, tinh tế, có sức bền nội tâm tốt; hợp giáo dục, y tế, dịch vụ cộng đồng và tư vấn.',
  },
  {
    id: 'pair_vu_tham', stars: ['vu_khuc', 'tham_lang'], title: 'Vũ Khúc – Tham Lang (Vũ Tham)', tone: 'cat', source: 'both',
    meaning: 'Sự kết hợp giữa kỷ luật tài chính và khả năng giao tế/kinh doanh. Thường bứt phá rõ hơn từ tuổi 30+ (tiên nan hậu dị).',
  },
  {
    id: 'pair_vu_phu', stars: ['vu_khuc', 'thien_phu'], title: 'Vũ Khúc – Thiên Phủ', tone: 'cat', source: 'both',
    meaning: 'Hai chính tinh tài bạch/tài khố song hành — rất giỏi lập kế hoạch tài chính, giữ tiền và tăng trưởng tài sản chắc chắn.',
  },
  {
    id: 'pair_liem_phu', stars: ['liem_trinh', 'thien_phu'], title: 'Liêm Trinh – Thiên Phủ', tone: 'cat', source: 'both',
    meaning: 'Nguyên tắc chặt chẽ đi cùng khả năng quản lý nguồn lực, hợp kiểm soát nội bộ, tài chính doanh nghiệp hoặc hành chính cấp cao.',
  },
  {
    id: 'pair_liem_tham', stars: ['liem_trinh', 'tham_lang'], title: 'Liêm Trinh – Tham Lang', tone: 'luu_y', source: 'both',
    meaning: 'Cảm xúc và khát vọng rất mạnh, sức hút cá nhân cao. Rất cần kỷ luật ranh giới, minh bạch tài chính và Tuần/Triệt/cát tinh điều tiết.',
  },
  {
    id: 'pair_liem_sat', stars: ['liem_trinh', 'that_sat'], title: 'Liêm Trinh – Thất Sát', tone: 'luu_y', source: 'both',
    meaning: 'Bản lĩnh thép, chịu áp lực lớn nhưng dễ căng thẳng. Hợp môi trường cạnh tranh minh bạch, tránh nóng vội khi xử lý xung đột.',
  },
  {
    id: 'pair_nhat_nguyet', stars: ['thai_duong', 'thai_am'], title: 'Thái Dương – Thái Âm (Nhật Nguyệt)', tone: 'cat', source: 'both',
    meaning: 'Cân bằng giữa hướng ngoại (Thái Dương) và chiều sâu (Thái Âm). Đồng cung tại Sửu/Mùi thường cần thêm Tam Hóa hoặc Tuần/Triệt mở sáng.',
  },
  {
    id: 'pair_ta_huu', stars: ['ta_phu', 'huu_bat'], title: 'Tả Phụ – Hữu Bật', tone: 'cat', source: 'both',
    meaning: 'Dễ có đồng đội, cộng sự và sự nâng đỡ từ tập thể; đặc biệt đắc lực khi đi cùng các sao lãnh đạo.',
  },
  {
    id: 'pair_xuong_khuc', stars: ['van_xuong', 'van_khuc'], title: 'Văn Xương – Văn Khúc', tone: 'cat', source: 'both',
    meaning: 'Tăng cường năng lực học thuật, thẩm mỹ, viết lách, trình bày và tạo dấu ấn trí tuệ.',
  },
  {
    id: 'pair_khoi_viet', stars: ['thien_khoi', 'thien_viet'], title: 'Thiên Khôi – Thiên Việt', tone: 'cat', source: 'both',
    meaning: 'Dễ gặp quý nhân dẫn dắt, cơ hội mở ra đúng lúc khi giữ thái độ cầu tiến và uy tín cá nhân.',
  },
  {
    id: 'pair_loc_ma', stars: ['loc_ton', 'thien_ma'], title: 'Lộc Tồn – Thiên Mã (Lộc Mã giao trì)', tone: 'cat', source: 'both',
    meaning: 'Càng năng động, đi xa, mở rộng thị trường hoặc học hỏi liên ngành càng dễ tạo ra nguồn thu nhập mới.',
  },
  {
    id: 'pair_hoa_linh', stars: ['hoa_tinh', 'linh_tinh'], title: 'Hỏa Tinh – Linh Tinh', tone: 'luu_y', source: 'both',
    meaning: 'Tạo tốc độ và sức bật đột biến khi đi cùng Tham Lang đắc địa, nhưng với sao nhu hòa dễ gây nóng vội hoặc áp lực tinh thần.',
  },
  {
    id: 'pair_kinh_da', stars: ['kinh_duong', 'da_la'], title: 'Kình Dương – Đà La', tone: 'luu_y', source: 'both',
    meaning: 'Biểu thị môi trường có tính cạnh tranh/thử thách cao — cần kết hợp quyết đoán đúng lúc (Kình) và kiên nhẫn (Đà).',
  },
  {
    id: 'pair_khong_kiep', stars: ['dia_khong', 'dia_kiep'], title: 'Địa Không – Địa Kiếp', tone: 'luu_y', source: 'both',
    meaning: 'Mang đến tư duy đột phá nhưng đi kèm biến động mạnh. Nên đa dạng hóa rủi ro tài chính và giữ tâm lý điềm tĩnh.',
  },
  {
    id: 'pair_dao_hong', stars: ['dao_hoa', 'hong_loan'], title: 'Đào Hoa – Hồng Loan', tone: 'cat', source: 'vn',
    meaning: 'Tăng duyên dáng, khiếu thẩm mỹ, sức hút trong giao tiếp xã hội và nghệ thuật; cần rõ ràng trong chuyện tình cảm.',
  },
  {
    id: 'pair_long_phuong', stars: ['long_tri', 'phuong_cac'], title: 'Long Trì – Phượng Các', tone: 'cat', source: 'both',
    meaning: 'Góp phần tạo sự tinh tế, chỉn chu, dễ có duyên với không gian sống/làm việc văn minh.',
  },
  {
    id: 'pair_khoc_hu', stars: ['thien_khoc', 'thien_hu'], title: 'Thiên Khốc – Thiên Hư', tone: 'trung', source: 'both',
    meaning: 'Nhạy cảm và hay trăn trở; khi hội thêm Thiên Mã, cát tinh tại Tý/Ngọ lại rất có duyên ăn nói, truyền thông và phản biện.',
  },
];

export function getStarProfile(starId: string): StarProfile | undefined {
  return MAJOR_STAR_PROFILES[starId] ?? MINOR_STAR_PROFILES[starId];
}
