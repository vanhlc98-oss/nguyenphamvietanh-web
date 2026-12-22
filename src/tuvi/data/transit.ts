/**
 * Dữ liệu Vận hạn (Đại hạn / Tiểu hạn / Lưu niên) rút từ PDF tr. 96–106
 * + Vòng Tràng Sinh (tr. 130–131) + Thư viện Phê Mệnh cô đọng (tr. 168–169).
 * Đã biên tập hiện đại hóa, loại bỏ ngôn từ cực đoan/nặng nề.
 */
export interface MajorTransitMeaning {
  starId: string;
  name: string;
  bright: string;
  dim: string;
  withCat: string;
  withSat: string;
  advice: string;
}

export const MAJOR_STAR_TRANSIT: Record<string, MajorTransitMeaning> = {
  tu_vi: {
    starId: 'tu_vi', name: 'Tử Vi',
    bright: 'Vận thế ổn định và tăng uy tín; thuận lợi nhận vai trò điều phối, nâng vị thế nghề nghiệp.',
    dim: 'Dễ thấy áp lực tự gánh hoặc thiếu người đồng điệu; cần chủ động phối hợp thay vì ôm đồm.',
    withCat: 'Gặp Tả Hữu, Khôi Việt, Khoa Quyền Lộc rất đẹp cho thăng tiến và mở rộng nguồn lực.',
    withSat: 'Gặp Sát Phá Tham hoặc sát tinh mạnh: tránh quyết định theo cái tôi, ưu tiên giữ ổn định.',
    advice: 'Lắng nghe đội ngũ, quản lý bằng quy trình thay vì chỉ dựa vào uy tín cá nhân.',
  },
  thien_co: {
    starId: 'thien_co', name: 'Thiên Cơ',
    bright: 'Vận đổi mới tích cực — hợp học kỹ năng mới, tái thiết kế công việc, mở dự án sáng tạo.',
    dim: 'Dễ nhiều việc xáo trộn hoặc nghĩ quá nhiều gây mỏi mệt tinh thần.',
    withCat: 'Hội Khoa Quyền Lộc thường gặp quý nhân gợi mở hướng đi hoặc cơ hội kinh doanh mới.',
    withSat: 'Gặp Cự Môn hãm/Đà La/Kị: kiểm tra kỹ kế hoạch trước khi chuyển hướng lớn.',
    advice: 'Chốt tối đa 2 ưu tiên lớn trong năm để không bị phân tán năng lượng.',
  },
  thai_duong: {
    starId: 'thai_duong', name: 'Thái Dương',
    bright: 'Danh tiếng và uy tín mở rộng; thuận cho truyền thông, công việc cộng đồng, học tập và quan hệ gia đình.',
    dim: 'Tốn sức nhiều, dễ phát sinh hiểu lầm hoặc chậm tiến độ công việc.',
    withCat: 'Hội Xương Khúc, Tả Hữu, Quyền Lộc: dễ đạt bước tiến nổi bật về chức vụ/thương hiệu.',
    withSat: 'Gặp Hóa Kị/sát tinh: giữ minh bạch giấy tờ, chăm sóc mắt và giấc ngủ.',
    advice: 'Phân bổ sức lực đều giữa công việc đối ngoại và thời gian nghỉ ngơi cá nhân.',
  },
  vu_khuc: {
    starId: 'vu_khuc', name: 'Vũ Khúc',
    bright: 'Tài chính và năng lực thực thi mạnh lên rõ rệt; hợp chốt mục tiêu kinh doanh và tích lũy.',
    dim: 'Dễ lo nghĩ về tiền bạc, công nợ hoặc áp lực hiệu suất công việc.',
    withCat: 'Gặp Hóa Quyền/Lộc Tồn/Xương Khúc/Tả Hữu: mưu sự thực tế dễ thành.',
    withSat: 'Gặp Kình Đà/Không Kiếp: không cho vay mượn thiếu chứng từ và tránh đầu tư tất tay.',
    advice: 'Xây kỷ luật dòng tiền rõ ràng và giữ sự mềm mỏng khi làm việc với cộng sự.',
  },
  thien_dong: {
    starId: 'thien_dong', name: 'Thiên Đồng',
    bright: 'Tinh thần dễ chịu, có duyên khởi đầu điều mới hoặc mở rộng trải nghiệm tích cực.',
    dim: 'Dễ gặp chuyện đầu xuôi đuôi chưa gọn nếu thiếu kế hoạch theo sát.',
    withCat: 'Hội Lương/Âm/Lộc: tài lộc nhẹ nhàng tăng thêm, gia đạo hòa thuận.',
    withSat: 'Gặp sát tinh xung: tránh trì hoãn việc quan trọng và quản lý chi tiêu phát sinh.',
    advice: 'Gắn cảm hứng sáng tạo với deadline rõ ràng.',
  },
  liem_trinh: {
    starId: 'liem_trinh', name: 'Liêm Trinh',
    bright: 'Thuận cho khẳng định năng lực, xử lý việc khó và tiến bước bằng nguyên tắc rõ ràng.',
    dim: 'Dễ căng thẳng vì quy định, hợp đồng hoặc cạnh tranh gay gắt.',
    withCat: 'Gặp cát tinh/Thiên Phủ: tài chính tích lũy ổn và uy tín tăng.',
    withSat: 'Gặp Thiên Hình/Kình Dương/Bạch Hổ: đặc biệt cẩn trọng pháp lý, hợp đồng và an toàn đi lại.',
    advice: 'Giữ sự bình tĩnh, minh bạch giấy tờ và tránh phản ứng nóng nảy.',
  },
  thien_phu: {
    starId: 'thien_phu', name: 'Thiên Phủ',
    bright: 'Vận củng cố nền tảng tốt: ổn định tài chính, phù hợp tích sản, sửa sang nhà cửa hoặc chuẩn hóa quy trình.',
    dim: 'Tiến độ chậm nhưng chắc; tránh kỳ vọng tăng trưởng đột biến ngắn hạn.',
    withCat: 'Hội Khoa Quyền Lộc: thuận lợi mở rộng năng lực vốn có.',
    withSat: 'Gặp Không Kiếp/Tuần Triệt: kiểm soát chi phí dự phòng, không chủ quan giữ tiền.',
    advice: 'Tập trung giữ vững nền móng và tối ưu hiệu suất tài sản sẵn có.',
  },
  thai_am: {
    starId: 'thai_am', name: 'Thái Âm',
    bright: 'Thuận lợi tích lũy tài chính, bất động sản, học sâu và tin vui gia đình.',
    dim: 'Cảm xúc dễ trồi sụt, công việc cần thêm thời gian mới rõ kết quả.',
    withCat: 'Hội Xương Khúc/Tả Hữu/Khoa Lộc: nhẹ nhàng gặt quả từ kế hoạch dài hạn.',
    withSat: 'Gặp Hỏa Linh/Kình Đà: ưu tiên giấc ngủ, cân bằng tâm lý và tránh thức khuya.',
    advice: 'Đi chậm chắc, đầu tư cho môi trường sống yên tĩnh giúp tăng năng suất rõ rệt.',
  },
  tham_lang: {
    starId: 'tham_lang', name: 'Tham Lang',
    bright: 'Năng lượng giao tiếp, mở rộng quan hệ và nắm bắt cơ hội mới rất mạnh.',
    dim: 'Dễ phân tâm, chi tiêu nhiều cho trải nghiệm hoặc cảm hứng nhất thời.',
    withCat: 'Gặp Hỏa/Linh ở tứ mộ hoặc Khoa/Lộc: rất thuận cho bứt phá kinh doanh.',
    withSat: 'Gặp Hao/Riêu/Kị: giữ kỷ luật chi tiêu, sinh hoạt và ranh giới quan hệ.',
    advice: 'Chuyển sự hào hứng thành hành động có đo lường thay vì dàn trải.',
  },
  cu_mon: {
    starId: 'cu_mon', name: 'Cự Môn',
    bright: 'Tài phân tích, thương thuyết và giải quyết vấn đề phát huy mạnh — hợp giảng dạy, tư vấn, đàm phán.',
    dim: 'Dễ phát sinh hiểu lầm lời nói, tranh luận hoặc vướng giấy tờ thủ tục.',
    withCat: 'Hội Thái Dương/Khoa Quyền Lộc: uy tín chuyên môn tăng cao.',
    withSat: 'Gặp Tang/Hổ/Kị/Quan Phù: chọn lời mềm mỏng, đọc kỹ hợp đồng trước khi ký.',
    advice: 'Lắng nghe trọn vẹn trước khi phản hồi và lưu lại thỏa thuận bằng văn bản.',
  },
  thien_tuong: {
    starId: 'thien_tuong', name: 'Thiên Tướng',
    bright: 'Thuận cho uy tín cá nhân, hợp tác công bằng và đảm nhận vai trò điều phối quan trọng.',
    dim: 'Dễ bị đặt vào tình huống khó xử giữa các bên nếu quá cả nể.',
    withCat: 'Hội Tả Hữu/Xương Khúc/Tử Phủ: công việc trôi chảy, dễ được tín nhiệm.',
    withSat: 'Gặp Kình Đà/Hỏa Linh/Không Kiếp: giữ ranh giới trách nhiệm rõ ràng, cẩn trọng tranh chấp.',
    advice: 'Đừng nhận trách nhiệm hộ người khác khi chưa có sự phân công minh bạch.',
  },
  thien_luong: {
    starId: 'thien_luong', name: 'Thiên Lương',
    bright: 'Vận ổn định, có tính bảo vệ tốt; thuận cho học tập, tư vấn, chăm sóc sức khỏe và xây uy tín dài hạn.',
    dim: 'Tiến độ chậm, đôi lúc gặp cảm giác phải kiên nhẫn chịu trách nhiệm thay người khác.',
    withCat: 'Hội cát tinh miếu địa: được tôn trọng, dễ gặp người chỉ đường.',
    withSat: 'Gặp Hỏa Linh/Kình Đà: tránh nóng vội tranh hơn thua, chú ý sức khỏe định kỳ.',
    advice: 'Hợp giải pháp an toàn, bền bỉ và chia sẻ kinh nghiệm cho người xung quanh.',
  },
  that_sat: {
    starId: 'that_sat', name: 'Thất Sát',
    bright: 'Giai đoạn quyết đoán, hợp xử lý dự án khó hoặc mở bước ngoặt mới trong công việc.',
    dim: 'Áp lực và biến động nhiều hơn bình thường; dễ cảm thấy vất vả, cô độc.',
    withCat: 'Đối chiếu Thiên Phủ hoặc hội cát tinh: chuyển áp lực thành thành tựu rõ nét.',
    withSat: 'Gặp Hình/Kình/Không Kiếp: chú ý an toàn di chuyển, giảm tốc độ và giữ quỹ dự phòng.',
    advice: 'Cân bằng giữa quyết liệt hành động và khả năng dừng lại điều chỉnh chiến lược.',
  },
  pha_quan: {
    starId: 'pha_quan', name: 'Phá Quân',
    bright: 'Rất hợp thay đổi mô hình cũ, khởi động kế hoạch mới và nâng cấp bản thân.',
    dim: 'Biến động mạnh về tài chính hoặc hướng đi; dễ hao tổn nếu chưa chuẩn bị kỹ.',
    withCat: 'Hội Văn Xương/Khôi Việt/Khoa Quyền Lộc: cải tổ mang lại kết quả sáng sủa.',
    withSat: 'Gặp Sát/Hao/Kị: thận trọng đầu tư mới, quan tâm sức khỏe gia đình.',
    advice: 'Thay đổi theo từng bước thử nghiệm nhỏ trước khi đặt cược toàn bộ.',
  },
};

export const MINOR_TRANSIT_NOTES: Record<string, string> = {
  luu_thai_tue: 'Trọng tâm biến động của năm xoay quanh cung này — cần làm việc chính danh, rõ ràng.',
  luu_tang_mon: 'Dễ phát sinh nỗi lo hoặc trách nhiệm tăng thêm; nên chuẩn bị phương án dự phòng.',
  luu_bach_ho: 'Gợi áp lực công việc/sức khỏe; hợp giữ nhịp đều và rà soát khám sức khỏe định kỳ.',
  luu_loc_ton: 'Điểm sáng hỗ trợ tích lũy và ổn định dòng tiền trong năm.',
  luu_kinh_duong: 'Năng lượng thúc đẩy nhanh nhưng dễ va chạm/nóng vội — cẩn trọng thao tác và giao tiếp.',
  luu_da_la: 'Tiến độ dễ chậm hoặc phát sinh việc cần kiên nhẫn tháo gỡ từng bước.',
  luu_thien_ma: 'Báo hiệu dịch chuyển, đi lại, công tác hoặc đổi môi trường trong năm.',
  luu_thien_khoc: 'Cảm xúc dễ trăn trở; chia sẻ với người tin cậy giúp nhẹ lòng.',
  luu_thien_hu: 'Cần kiểm chứng thông tin kỹ trước khi kỳ vọng hoặc đầu tư.',
};

/** 12 giai đoạn Vòng Tràng Sinh theo lý Dịch & Toàn Thư (tr. 130–131) */
export const TRANG_SINH_MEANINGS: Record<string, { phase: string; meaning: string }> = {
  'Tràng Sinh': { phase: 'Khởi nguồn', meaning: 'Năng lượng tươi mới, tiềm năng phát triển, thuận cho bắt đầu và học hỏi.' },
  'Mộc Dục': { phase: 'Tắm gội', meaning: 'Giai đoạn nhạy cảm, đang định hình — dễ thích cái mới nhưng cần giữ sự tỉnh táo.' },
  'Quan Đới': { phase: 'Trưởng thành', meaning: 'Bắt đầu tự lập, xây dựng hình ảnh và trách nhiệm cá nhân rõ nét.' },
  'Lâm Quan': { phase: 'Cường thịnh', meaning: 'Năng lực thực thi vững, dễ được giao nhiệm vụ quan trọng và có thành tựu.' },
  'Đế Vượng': { phase: 'Đỉnh cao', meaning: 'Độ chín và xung lực mạnh nhất; cần khiêm tốn và chuẩn bị phương án duy trì.' },
  'Suy': { phase: 'Chuyển nhịp', meaning: 'Chậm lại để nhìn sâu, ưu tiên chất lượng và giữ sức thay vì chạy theo số lượng.' },
  'Bệnh': { phase: 'Điều chỉnh', meaning: 'Dễ mệt mỏi hoặc nhận ra điểm yếu cần sửa; nên chăm sóc sức khỏe và nghỉ ngơi.' },
  'Tử': { phase: 'Tĩnh lặng', meaning: 'Thiên về nội tâm, khép lại điều cũ để chuẩn bị cho chu kỳ mới.' },
  'Mộ': { phase: 'Tích trữ', meaning: 'Giai đoạn gom góp, bảo toàn, chờ thời điểm bứt phá khi có động lực phù hợp.' },
  'Tuyệt': { phase: 'Chạm đáy chuyển vòng', meaning: 'Khép hẳn một hướng cũ; càng linh hoạt đổi mới càng dễ mở ra chương mới.' },
  'Thai': { phase: 'Mầm mới', meaning: 'Ý tưởng mới đang hình thành nhưng còn non — cần bảo vệ và nuôi dưỡng kỹ.' },
  'Dưỡng': { phase: 'Nuôi dưỡng', meaning: 'Bồi đắp nền tảng, học tập và chăm chút bền bỉ cho mục tiêu dài hạn.' },
};

/** Thư viện Phê Mệnh cô đọng 4–8 chữ (rút cảm hứng từ tr. 168–169) */
export interface PheMenhMotif {
  id: string;
  phrase: string;
  translation: string;
  summary: string;
}

export const PHE_MENH_MOTIFS: Record<string, PheMenhMotif> = {
  van_long_phong_ho: {
    id: 'van_long_phong_ho',
    phrase: 'Vân long phong hổ',
    translation: 'Rồng gặp mây, hổ được gió',
    summary: 'Nội lực vững lại gặp thời thuận — dễ phát huy rõ thế mạnh khi chủ động nắm bắt.',
  },
  ngoc_uan_thach_trung: {
    id: 'ngoc_uan_thach_trung',
    phrase: 'Ngọc uẩn thạch trung',
    translation: 'Ngọc quý ẩn trong đá',
    summary: 'Giá trị chiều sâu càng qua rèn luyện và thời gian càng sáng rõ.',
  },
  than_kiem_hoa_long: {
    id: 'than_kiem_hoa_long',
    phrase: 'Thần kiếm hóa long',
    translation: 'Rèn giũa rồi bứt phá',
    summary: 'Sức bền lớn: đi qua áp lực và giai đoạn thử thách để nâng tầm bản lĩnh.',
  },
  bao_ma_kim_yen: {
    id: 'bao_ma_kim_yen',
    phrase: 'Bảo mã kim yên',
    translation: 'Ngựa tốt yên vàng',
    summary: 'Nền tảng và môi trường hỗ trợ khá hài hòa, thuận cho lộ trình tăng trưởng đều.',
  },
  bi_cuc_thai_lai: {
    id: 'bi_cuc_thai_lai',
    phrase: 'Bĩ cực thái lai',
    translation: 'Hết gian nan tới hanh thông',
    summary: 'Không nên nản ở giai đoạn đầu; giữ kỷ luật và kiên nhẫn sẽ chuyển thế rõ rệt.',
  },
  thuyen_qua_song_lon: {
    id: 'thuyen_qua_song_lon',
    phrase: 'Định hướng vượt sóng',
    translation: 'Vững tay lái giữa biến động',
    summary: 'Môi trường giàu thay đổi — luôn giữ la bàn mục tiêu và quỹ dự phòng an toàn.',
  },
  minh_kinh_chieu_anh: {
    id: 'minh_kinh_chieu_anh',
    phrase: 'Minh kính phản quang',
    translation: 'Gương sáng linh hoạt',
    summary: 'Thích ứng rất nhanh theo môi trường; chọn đúng thầy, đúng bạn là chìa khóa thành công.',
  },
  canh_xuan_tuoi_tot: {
    id: 'canh_xuan_tuoi_tot',
    phrase: 'Đắc thời bồi gốc',
    translation: 'Gặp nhịp thuận, giữ vững gốc',
    summary: 'Vừa có cơ hội phát triển vừa cần đều tay củng cố nội lực và các mối quan hệ.',
  },
};
