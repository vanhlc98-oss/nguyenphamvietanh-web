export interface PoetryEntry {
  id: string;
  source: 'toan_thu' | 'phu_nom';
  category: 'menh_than' | 'tai_quan' | 'tinh_cam' | 'hoc_thuat' | 'suc_khoe' | 'van_han';
  tone: 'cat' | 'trung' | 'luu_y';
  /** Các sao liên quan (tối thiểu 1 sao phải xuất hiện ở cung đang xét hoặc TPTC) */
  requiredStars: string[];
  /** Nếu chỉ định thì cung phải nằm trong danh sách branch 0..11 */
  branches?: number[];
  /** Nếu chỉ định thì palaceOrder phải nằm trong danh sách 0..11 */
  palaceOrders?: number[];
  verse: string;
  modernMeaning: string;
}

/**
 * Kho câu phú chọn lọc từ:
 * - Đẩu số cốt tủy phú (PDF tr. 151–162)
 * - Phú nôm cốt tủy (PDF tr. 162–167)
 * Đã biên tập bỏ các câu cực đoan/mê tín/kỳ thị giới tính.
 */
export const CURATED_POETRY: readonly PoetryEntry[] = [
  {
    id: 'ctp_01', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['tu_vi'], branches: [6], palaceOrders: [0],
    verse: 'Tử Vi cư Ngọ vô sát tấu, vị chí công khanh.',
    modernMeaning: 'Tử Vi tọa Mệnh tại Ngọ ít sát tinh: phong thái tự chủ, uy tín tốt và dễ đảm nhận vị trí dẫn dắt.',
  },
  {
    id: 'ctp_02', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['vu_khuc'], branches: [1, 4, 7, 10], palaceOrders: [0, 4, 8],
    verse: 'Vũ Khúc miếu viên, uy danh hách hách.',
    modernMeaning: 'Vũ Khúc đắc vị tại tứ mộ: thực tế, quyết liệt, có năng lực tạo dựng thành tựu tài chính và quản trị rõ ràng.',
  },
  {
    id: 'ctp_03', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['thien_co', 'thien_luong'], palaceOrders: [0],
    verse: 'Thiện Ấm triều cương, nhân từ chi trưởng.',
    modernMeaning: 'Cơ–Lương hội tụ ở Mệnh: tư duy sâu sắc, sống thiện tâm và có khiếu làm cố vấn/dẫn dắt.',
  },
  {
    id: 'ctp_04', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_dong', 'thien_luong'], branches: [2, 8], palaceOrders: [0, 4],
    verse: 'Dần Thân tối hỉ Đồng Lương thủ hội.',
    modernMeaning: 'Đồng–Lương tại trục Dần/Thân: ổn định, bền bỉ, dễ thành công trong giáo dục, y tế, dịch vụ hoặc chuyên môn sâu.',
  },
  {
    id: 'ctp_05', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thai_duong', 'van_xuong'], palaceOrders: [4],
    verse: 'Thái Dương hội Văn Xương ư Quan Lộc, hoàng điện triều ban.',
    modernMeaning: 'Thái Dương gặp Văn Xương ở Quan Lộc: thuận lợi thi cử, học thuật, công danh và công việc có tính đại diện.',
  },
  {
    id: 'ctp_06', source: 'toan_thu', category: 'tinh_cam', tone: 'cat',
    requiredStars: ['thai_am', 'van_khuc'], palaceOrders: [10],
    verse: 'Thái Âm đồng Văn Khúc ư Thê cung, thiềm cung chiết quế.',
    modernMeaning: 'Thái Âm gặp Văn Khúc ở Phu Thê: dễ gặp bạn đời tinh tế, có học thức và đồng điệu thẩm mỹ.',
  },
  {
    id: 'ctp_07', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['loc_ton'], palaceOrders: [3, 8],
    verse: 'Lộc Tồn thủ ư điền tài, đôi kim tích ngọc.',
    modernMeaning: 'Lộc Tồn đóng Tài/Điền: có ý thức tích lũy tốt, phù hợp chiến lược xây dựng tài sản từng bước chắc chắn.',
  },
  {
    id: 'ctp_08', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_phu'], branches: [10], palaceOrders: [0],
    verse: 'Thiên Phủ lâm Tuất hữu tinh phù, yêu kim y tử.',
    modernMeaning: 'Thiên Phủ tại Tuất có cát tinh trợ: vững vàng, giữ chữ tín và quản trị nguồn lực rất tốt.',
  },
  {
    id: 'ctp_09', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['ta_phu', 'huu_bat'], palaceOrders: [0],
    verse: 'Tả Phụ Hữu Bật, bình tính khoan hậu.',
    modernMeaning: 'Có Tả–Hữu ở Mệnh: tính tình cởi mở, dễ phối hợp và thường nhận được sự nâng đỡ từ tập thể.',
  },
  {
    id: 'ctp_10', source: 'toan_thu', category: 'hoc_thuat', tone: 'cat',
    requiredStars: ['van_khuc', 'vu_khuc'], palaceOrders: [0],
    verse: 'Văn Khúc Vũ Khúc vi nhân đa học đa năng.',
    modernMeaning: 'Văn Khúc – Vũ Khúc hội Mệnh: vừa có đầu óc thực tế, vừa có sự tinh tế/ngôn ngữ, rất đa năng.',
  },
  {
    id: 'ctp_11', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['that_sat'], branches: [2, 8, 0, 6], palaceOrders: [0],
    verse: 'Thất Sát triều đẩu, tước lộc vinh xương.',
    modernMeaning: 'Thất Sát ở Dần/Thân/Tý/Ngọ tại Mệnh: ý chí mạnh, độc lập và dễ đứng mũi chịu sào trong công việc.',
  },
  {
    id: 'ctp_12', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['that_sat'], palaceOrders: [4],
    verse: 'Thất Sát cư Quan đắc địa, uy áp vạn nhân.',
    modernMeaning: 'Thất Sát đắc địa tại Quan Lộc: bản lĩnh điều hành công việc áp lực cao, dứt khoát và có uy tín thực chiến.',
  },
  {
    id: 'ctp_13', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['loc_ton', 'thien_ma'], palaceOrders: [6],
    verse: 'Lộc Mã Thiên Di, sinh tài hữu lực.',
    modernMeaning: 'Lộc Mã ở Thiên Di: càng mở rộng môi trường, đi công tác hoặc giao thương bên ngoài càng có cơ hội thu nhập tốt.',
  },
  {
    id: 'ctp_14', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['cu_mon', 'thien_co'], palaceOrders: [3],
    verse: 'Cự Cơ điền trạch, phú hữu lâu đài.',
    modernMeaning: 'Cơ–Cự đắc địa tại Điền Trạch: biết tính toán bài bản trong việc chọn và phát triển không gian sống/tài sản.',
  },
  {
    id: 'ctp_15', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['thien_dong'], palaceOrders: [0],
    verse: 'Thiên Đồng bạch thủ thành gia.',
    modernMeaning: 'Thiên Đồng đắc địa ở Mệnh: dễ tự gây dựng từ nền tảng khiêm tốn nhờ sự mềm dẻo và lạc quan.',
  },
  {
    id: 'ctp_16', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['thien_ma'], palaceOrders: [0],
    verse: 'Thiên Mã nhập mệnh, mẫn tiệp đa năng.',
    modernMeaning: 'Thiên Mã ở Mệnh: nhanh nhẹn, năng động, thích ứng tốt với thay đổi và giàu năng lượng hành động.',
  },
  {
    id: 'ctp_17', source: 'toan_thu', category: 'menh_than', tone: 'cat',
    requiredStars: ['thien_co'], palaceOrders: [0],
    verse: 'Thiên Cơ tại viên, xảo tài xuất chúng.',
    modernMeaning: 'Thiên Cơ đắc địa ở Mệnh: đầu óc linh hoạt, giải quyết vấn đề nhanh và giàu ý tưởng sáng tạo.',
  },
  {
    id: 'ctp_18', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['vu_khuc', 'thien_luong'], palaceOrders: [6],
    verse: 'Tài Ấm tọa ư Thiên Di, cự thương cao cổ.',
    modernMeaning: 'Vũ Khúc – Thiên Lương ở Thiên Di: hợp làm kinh doanh, thương mại hoặc tư vấn bằng uy tín chuyên môn.',
  },
  {
    id: 'ctp_19', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['tham_lang', 'hoa_tinh'], branches: [1, 4, 7, 10], palaceOrders: [0, 8],
    verse: 'Tham Lang Hỏa Tinh cư miếu vượng, danh chấn chư bang.',
    modernMeaning: 'Tham Lang gặp Hỏa Tinh ở tứ mộ: sức bật rất nhanh khi gặp đúng thời điểm kinh doanh/dự án.',
  },
  {
    id: 'ctp_20', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['tham_lang', 'linh_tinh'], branches: [1, 4, 7, 10], palaceOrders: [0, 8],
    verse: 'Tham Linh tịnh thủ, tướng tướng chi danh.',
    modernMeaning: 'Tham Lang gặp Linh Tinh ở tứ mộ: kiên trì tập trung rồi bứt phá mạnh mẽ.',
  },
  {
    id: 'ctp_21', source: 'toan_thu', category: 'tai_quan', tone: 'luu_y',
    requiredStars: ['loc_ton'], palaceOrders: [5],
    verse: 'Lộc cư nô bộc, túng hữu quan dã bôn trì.',
    modernMeaning: 'Lộc ở Nô Bộc: dễ mang lại giá trị cho cộng sự/khách hàng trước, cần phân định rõ quyền lợi để bản thân không thiệt thòi.',
  },
  {
    id: 'ctp_22', source: 'toan_thu', category: 'menh_than', tone: 'luu_y',
    requiredStars: ['cu_mon'], branches: [4, 10], palaceOrders: [0],
    verse: 'Thìn Tuất ưng hiềm hãm Cự Môn.',
    modernMeaning: 'Cự Môn ở Thìn/Tuất: dễ gặp hiểu lầm hoặc nặng lòng suy nghĩ; nên giữ giao tiếp rõ ràng và thực tế.',
  },
  {
    id: 'ctp_23', source: 'toan_thu', category: 'hoc_thuat', tone: 'cat',
    requiredStars: ['thien_co', 'thien_luong', 'van_xuong'], palaceOrders: [0],
    verse: 'Lương Cơ xảo biến đa tài, ngộ Xương Khúc nhi mẫn tiệp.',
    modernMeaning: 'Cơ–Lương gặp Xương/Khúc: vừa sâu sắc, vừa khéo diễn đạt — rất hợp nghiên cứu, giảng dạy và hoạch định.',
  },
  {
    id: 'ctp_24', source: 'toan_thu', category: 'suc_khoe', tone: 'cat',
    requiredStars: ['thien_phu'], palaceOrders: [7],
    verse: 'Thiên Phủ lâm giải ách nhi vô bệnh.',
    modernMeaning: 'Thiên Phủ ở Tật Ách: thể trạng nhìn chung bền và có sức hồi phục tốt nếu duy trì sinh hoạt điều độ.',
  },
  {
    id: 'ctp_25', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['tam_thai', 'bat_toa'], branches: [1, 4, 7, 10], palaceOrders: [0],
    verse: 'Mộ trung Thai Tọa, văn mưu vũ lược kiêm ưu.',
    modernMeaning: 'Tam Thai – Bát Tọa ở tứ mộ tại Mệnh: đĩnh đạc, có năng lực tổ chức và tư duy chiến lược bài bản.',
  },
  {
    id: 'ctp_26', source: 'toan_thu', category: 'menh_than', tone: 'trung',
    requiredStars: ['thien_hinh'], branches: [2, 8, 3, 9], palaceOrders: [0],
    verse: 'Thiên Hình Dần Thân Mão Dậu, tính cách cương nghị.',
    modernMeaning: 'Thiên Hình đắc địa tại Mệnh: kỷ luật, trọng nguyên tắc, hợp ngành cần chuẩn mực cao (luật, y khoa, kiểm định).',
  },
  {
    id: 'ctp_27', source: 'toan_thu', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_khoc', 'thien_hu'], branches: [0, 6], palaceOrders: [0],
    verse: 'Khốc Hư Tý Ngọ đồng cung, tiền bần hậu phú.',
    modernMeaning: 'Khốc–Hư tại Tý/Ngọ: giai đoạn đầu nhiều trăn trở rèn giũa, càng về sau càng chín chắn và vững vàng.',
  },
  {
    id: 'ctp_28', source: 'toan_thu', category: 'van_han', tone: 'cat',
    requiredStars: ['tu_vi'], palaceOrders: [0],
    verse: 'Vận suy hạn suy, hỉ Tử Vi chi giải hung.',
    modernMeaning: 'Khi Mệnh/Thân có Tử Vi sáng, khả năng giữ vững tâm thế và xoay chuyển khó khăn trong các giai đoạn trắc trở tốt hơn.',
  },
  {
    id: 'ctp_29', source: 'toan_thu', category: 'tai_quan', tone: 'trung',
    requiredStars: ['thai_duong', 'thai_am', 'van_xuong', 'van_khuc'], palaceOrders: [0],
    verse: 'Âm Dương hội Xương Khúc, xuất thế vinh hoa.',
    modernMeaning: 'Nhật–Nguyệt hội Xương–Khúc: nhạy về tri thức, nghệ thuật và truyền thông, dễ tạo dấu ấn cá nhân.',
  },
  {
    id: 'ctp_30', source: 'toan_thu', category: 'menh_than', tone: 'trung',
    requiredStars: ['thien_phu', 'tu_vi'], palaceOrders: [0],
    verse: 'Tử Phủ đồng cung tối vi phúc hậu, thiết hiềm nội trở Triệt Tuần.',
    modernMeaning: 'Tử–Phủ đồng cung rất vững vàng; nếu gặp Tuần/Triệt thì thành quả có thể đến chậm hơn nhưng vẫn chắc chắn.',
  },

  // === PHÚ NÔM CỐT TỦY (tr. 162–167) ===
  {
    id: 'pn_01', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['hoa_cai', 'bach_ho', 'phuong_cac', 'long_tri'], palaceOrders: [0],
    verse: 'Tứ Linh Cái Hổ Phượng Long, công danh quyền thế lẫy lừng một mai.',
    modernMeaning: 'Hội bộ Tứ Linh ở Mệnh: phong thái chuyên nghiệp, tự trọng và dễ xây dựng uy tín lâu dài.',
  },
  {
    id: 'pn_02', source: 'phu_nom', category: 'hoc_thuat', tone: 'cat',
    requiredStars: ['bach_ho', 'tau_thu'], palaceOrders: [0, 4],
    verse: 'Hổ mà gặp Tấu đồng cung, công danh thi cử nên công dễ dàng.',
    modernMeaning: 'Bạch Hổ gặp Tấu Thư: diễn đạt mạch lạc, lợi cho thi cử, thuyết trình và công việc giấy tờ/hành chính.',
  },
  {
    id: 'pn_03', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_ma', 'hoa_tinh'], palaceOrders: [0, 6, 4],
    verse: 'Mã ngộ Linh Hỏa miếu cung, chiến binh Mã ấy vẫy vùng mọi nơi.',
    modernMeaning: 'Thiên Mã gặp Hỏa/Linh đắc địa: giàu năng lượng hành động, làm việc tốc độ và chủ động mở đường mới.',
  },
  {
    id: 'pn_04', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_ma', 'thien_khoc', 'dieu_khach'], palaceOrders: [0, 6],
    verse: 'Mã cùng Khốc Khách hợp vào, ngựa kia có nhạc anh hào lên yên.',
    modernMeaning: 'Mã–Khốc–Khách: rất có duyên ăn nói, thuyết phục, truyền thông và di chuyển giao thương.',
  },
  {
    id: 'pn_05', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['vu_khuc', 'tham_lang'], palaceOrders: [8],
    verse: 'Vũ Tham tài bạch phải tường, không gia ác sát ấy phương hoạnh tài.',
    modernMeaning: 'Vũ–Tham ở cung Tài Bạch ít sát tinh: có nhạy bén thương mại tốt, dễ bật lên ở giai đoạn trung vận.',
  },
  {
    id: 'pn_06', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_co', 'thien_luong', 'loc_ton', 'thien_ma'], palaceOrders: [8],
    verse: 'Cơ Lương Lộc Mã ấy ai, Thạch Sùng kim ốc có sai đâu mà.',
    modernMeaning: 'Cơ–Lương hội Lộc–Mã ở Tài Bạch: tư duy tài chính thông minh, linh hoạt tạo thêm giá trị từ tri thức và giao thương.',
  },
  {
    id: 'pn_07', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thai_tue', 'bach_ho', 'quan_phu', 'van_xuong'], palaceOrders: [4],
    verse: 'Tuế Hổ Phù hợp Khúc Xương, có tài hùng biện văn chương hơn người.',
    modernMeaning: 'Tuế–Hổ–Phù hội Xương–Khúc ở Quan Lộc: nổi bật về lập luận, viết lách, giảng dạy hoặc pháp lý.',
  },
  {
    id: 'pn_08', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['van_khuc', 'van_xuong', 'long_tri', 'phuong_cac'], palaceOrders: [4],
    verse: 'Khúc Xương Long Phượng phát văn.',
    modernMeaning: 'Xương–Khúc–Long–Phượng ở Quan Lộc: hợp con đường học thuật, sáng tạo, nội dung và đào tạo.',
  },
  {
    id: 'pn_09', source: 'phu_nom', category: 'menh_than', tone: 'luu_y',
    requiredStars: ['thien_dong'], palaceOrders: [0],
    verse: 'Thiên Đồng thủ Mệnh ấy là, đổi thay tính khí khó mà chiều nuông.',
    modernMeaning: 'Thiên Đồng thủ Mệnh dễ đổi hứng thú; rèn thói quen kiên trì theo từng chặng ngắn sẽ cực kỳ hiệu quả.',
  },
  {
    id: 'pn_10', source: 'phu_nom', category: 'tai_quan', tone: 'cat',
    requiredStars: ['thien_luong', 'thai_duong'], branches: [3], palaceOrders: [0],
    verse: 'Mão cung Lương Nhật đồng sinh, mặt tươi vuông vắn đời danh quan sang.',
    modernMeaning: 'Nhật–Lương đồng cung tại Mão ở Mệnh: sáng sủa, đàng hoàng, thuận lợi cho công việc tạo ảnh hưởng xã hội tích cực.',
  },
  {
    id: 'pn_11', source: 'phu_nom', category: 'tinh_cam', tone: 'cat',
    requiredStars: ['thien_tuong'], palaceOrders: [10],
    verse: 'Thiên Tướng đứng đắn lạ thường.',
    modernMeaning: 'Thiên Tướng ở Phu Thê: coi trọng sự ngay thẳng, tinh tế và chăm lo lâu dài trong hôn nhân.',
  },
  {
    id: 'pn_12', source: 'phu_nom', category: 'menh_than', tone: 'trung',
    requiredStars: ['phong_cao', 'thien_tuong'], palaceOrders: [4, 0],
    verse: 'Phong Cáo Thiên Tướng chính tinh.',
    modernMeaning: 'Phong Cáo đi cùng Thiên Tướng: dễ được ghi nhận năng lực qua chứng nhận, bằng khen hoặc vị trí quản lý.',
  },
  {
    id: 'pn_13', source: 'phu_nom', category: 'menh_than', tone: 'luu_y',
    requiredStars: ['cu_mon', 'thai_tue', 'thien_hinh'], palaceOrders: [0, 4],
    verse: 'Cự gặp Hổ Tuế Hình hội viên, ấy là nghề thầy kiện quan tòa.',
    modernMeaning: 'Cự Môn gặp Hổ/Tuế/Hình: tư duy phản biện cực sắc — rất hợp luật, kiểm định, tư vấn và tranh biện văn minh.',
  },
  {
    id: 'pn_14', source: 'phu_nom', category: 'menh_than', tone: 'trung',
    requiredStars: ['pha_quan'], branches: [4, 10], palaceOrders: [0],
    verse: 'Phá Quân Thìn Tuất, gặp Khoa Tuần phản ác vi lương.',
    modernMeaning: 'Phá Quân ở Thìn/Tuất gặp Hóa Khoa hoặc Tuần: biết chuyển hóa cá tính mạnh thành sự đột phá có kỷ luật.',
  },
  {
    id: 'pn_15', source: 'phu_nom', category: 'tai_quan', tone: 'luu_y',
    requiredStars: ['thien_ma'], palaceOrders: [6],
    verse: 'Long đong đông tẩu tây trì, bởi vì Cơ Mã Thiên Di hãm nhàn.',
    modernMeaning: 'Thiên Mã/Thiên Cơ tại Thiên Di gặp trắc trở: nên lên kế hoạch kỹ trước khi đi xa hoặc đổi việc liên tục.',
  },
];
