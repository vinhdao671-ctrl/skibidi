// src/data.js
export const destinations = [
  {
    id: "bau-sau",
    title: "Bàu Sấu (Vùng ngập nước Ramsar)",
    description: "Là vùng đất ngập nước thứ hai của Việt Nam được công nhận là khu Ramsar thế giới. Nơi cư ngụ của loài cá sấu xiêm thuần chủng cùng hệ sinh thái độc đáo, cảnh quan hoang sơ với mặt hồ phẳng lặng, bao quanh bởi rừng nguyên sinh.",
    image: "https://thiennhienmoitruong.vn/upload/images/btv/btv/da-dang-sinh-bau.jpg",
    category: "Khám phá thiên nhiên",
    coordinates: { lat: 11.4552, lng: 107.3688 },
    highlights: ["Môi trường sống của cá sấu xiêm thuần chủng", "Hệ sinh thái đất ngập nước độc đáo", "Cảnh quan hoang sơ, mặt hồ phẳng lặng"]
  },
  {
    id: "tuyen-thu-dem",
    title: "Tuyến tham quan Thú đêm (Night Safari)",
    description: "Hoạt động quan sát động vật hoang dã vào ban đêm bằng xe mui trần chuyên dụng dọc theo các trảng cỏ, mang lại trải nghiệm hòa mình vào thế giới tự nhiên đầy kỳ bí.",
    image: "https://bizweb.dktcdn.net/100/514/927/files/ngam-dong-vat-hoang-da-ve-dem-nam-cat-tien-6d01d0ef-dfed-4177-8ea1-73973d9e6406.jpg?v=1756523031687",
    category: "Trải nghiệm",
    coordinates: { lat: 11.4300, lng: 107.4200 },
    highlights: ["Quan sát động vật hoang dã ban đêm", "Tiếp cận tập tính kiếm ăn của nai, mễn, heo rừng", "Di chuyển bằng xe mui trần chuyên dụng"]
  },
  {
    id: "dao-tien",
    title: "Đảo Tiên (Trung tâm cứu hộ)",
    description: "Khu vực đảo rộng khoảng 57 ha trên sông Đồng Nai, được lập ra để cứu hộ và phục hồi bản năng cho các loài linh trưởng quý hiếm và gấu bị săn bắt lậu.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvvxCjmPFQb5DVhM679itOBn84fKnPiweeb5mRZk0Abe5IL9Gh6O0_vQY&s=10",
    category: "Bảo tồn",
    coordinates: { lat: 11.4178, lng: 107.4284 },
    highlights: ["Cứu hộ linh trưởng (vượn đen má vàng, voọc bạc...)", "Phục hồi bản năng cho gấu", "Minh chứng cho nỗ lực bảo tồn quốc tế"]
  },
  {
    id: "cay-co-thu",
    title: "Hệ thống cây cổ thụ đại ngàn",
    description: "Những 'cụ' cây có tuổi đời từ hàng trăm đến hàng ngàn năm như Cây Tung với bộ rễ bạnh vè khổng lồ vươn rộng hàng chục mét và Cây Gõ Bác Đồng lịch sử.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2000&auto=format&fit=crop",
    category: "Tham quan",
    coordinates: { lat: 11.4350, lng: 107.4220 },
    highlights: ["Tuổi đời hàng trăm đến hàng ngàn năm", "Chiêm ngưỡng bộ rễ bạnh vè khổng lồ", "Thăm Cây Gõ Bác Đồng nổi tiếng"]
  }
];
// src/data.js (Thêm vào cuối file)

export const junglesItems = [
  {
    id: "rung-la-rong-thuong-xanh",
    title: "Rừng tự nhiên lá rộng thường xanh",
    description: "Là kiểu rừng đặc trưng và chiếm diện tích lớn tại vùng lõi Nam Cát Tiên. Nổi bật với thảm thực vật xanh quanh năm, ưu thế bởi các loài cây đại thụ thuộc họ Dầu (Dipterocarpaceae) vươn cao, tạo nên hệ sinh thái có mức độ đa dạng sinh học cao nhất vườn quốc gia.",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
    category: "Hệ sinh thái rừng",
    coordinates: { lat: 11.4385, lng: 107.4120 },
    highlights: [
      "Cấu trúc rừng đa tầng dày đặc từ tầng thảm tươi đến tầng vượt tán",
      "Nơi phân bố của các loài cây gỗ quý hiếm như Cẩm lai, Giáng hương",
      "Sinh cảnh lý tưởng của nhiều loài chim và động vật hoang dã quý hiếm"
    ]
  },
  {
    id: "rung-hon-giao-go-tre-nua",
    title: "Rừng hỗn giao gỗ và tre nứa",
    description: "Kiểu rừng hình thành phổ biến tại các khu vực từng chịu tác động hoặc có điều kiện thổ nhưỡng đặc biệt. Sự kết hợp đan xen giữa các cây gỗ chịu sáng và quần thể tre nứa, lồ ô dày đặc tạo nên sinh cảnh thông thoáng nhưng vô cùng độc đáo.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2000&auto=format&fit=crop",
    category: "Hệ sinh thái rừng",
    coordinates: { lat: 11.4410, lng: 107.4350 },
    highlights: [
      "Sự chiếm ưu thế rõ rệt của các họ tre, nứa và lồ ô tự nhiên",
      "Nguồn cung cấp thức ăn quan trọng bậc nhất cho Voi châu Á và các loài thú móng guốc",
      "Cảnh quan rừng thoáng đãng, dễ quan sát động vật di chuyển hơn rừng rậm"
    ]
  },
  {
    id: "rung-ngap-nuoc-ngot",
    title: "Rừng ngập nước ngọt tự nhiên",
    description: "Hệ sinh thái rừng đặc hữu phân bố bao quanh khu vực hệ thống Bàu Sấu và các vùng đất trũng ngập nước theo mùa. Thảm thực vật tại đây có khả năng thích nghi phi thường với chế độ thủy văn ngập nước ngắt quãng từ sông Đồng Nai.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop",
    category: "Hệ sinh thái rừng",
    coordinates: { lat: 11.4580, lng: 107.3650 },
    highlights: [
      "Hệ thực vật đặc trưng chịu nước như cây Lá buông, Mây nước",
      "Vành đai bảo vệ và duy trì nguồn nước sinh hoạt cho khu Ramsar Bàu Sấu",
      "Khu vực tập trung kiếm ăn trọng điểm của các loài chim nước và bò sát"
    ]
  }
];