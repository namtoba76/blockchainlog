import { db, postsTable } from "@workspace/db";
import { count } from "drizzle-orm";

const SEED_POSTS = [
  {
    "title": "Bitcoin ETF Hút Tỷ Đô Trong Tuần Đầu: Kỷ Lục Mọi Thời Đại",
    "content": "<p>Chỉ trong 5 ngày giao dịch đầu tiên sau khi được SEC chấp thuận, các quỹ ETF Bitcoin giao ngay tại Mỹ đã thu hút hơn 10 tỷ USD vốn đầu tư, phá vỡ mọi kỷ lục ra mắt ETF trong lịch sử Mỹ.</p><h2>Các quỹ dẫn đầu</h2><p><strong>BlackRock IBIT:</strong> Dẫn đầu với hơn 4 tỷ USD AUM chỉ sau một tuần, được xây dựng trên nền tảng Coinbase Custody.</p><p><strong>Fidelity FBTC:</strong> Thu hút lượng vốn khổng lồ, đặc biệt từ tệp khách hàng cao tuổi quen thuộc với thương hiệu Fidelity lâu đời.</p><p><strong>ARK 21Shares ARKB:</strong> Quỹ do Cathie Wood đứng đầu có màn ra mắt ấn tượng nhờ cộng đồng fan trung thành.</p><h2>Tác động đến thị trường</h2><p>Dòng tiền khổng lồ từ ETF tạo ra áp lực mua BTC mạnh mẽ trên thị trường spot trong khi nguồn cung trên sàn ngày càng cạn kiệt.</p>",
    "excerpt": "Các quỹ ETF Bitcoin giao ngay đạt kỷ lục dòng vốn vào trong lịch sử ETF Mỹ, vượt qua cả vàng và dầu thô.",
    "category": "Bitcoin",
    "coverImageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    "publishedAt": "2024-01-15T00:00:00+00:00"
  },
  {
    "title": "Polkadot và Hệ Sinh Thái Parachain: Bức Tranh Đa Chuỗi",
    "content": "<p>Trong khi Bitcoin và Ethereum chiếm phần lớn sự chú ý của thị trường, Polkadot đang âm thầm xây dựng một trong những hệ sinh thái blockchain phức tạp và thú vị nhất hiện nay.</p><h2>Kiến trúc độc đáo</h2><p>Polkadot sử dụng mô hình Relay Chain + Parachain, cho phép các blockchain chuyên biệt hoạt động song song trong khi chia sẻ bảo mật với Relay Chain, giúp mỗi parachain tối ưu hóa cho use case cụ thể.</p><h2>Các parachain nổi bật</h2><p><strong>Acala:</strong> Hub DeFi của Polkadot với stablecoin aUSD. <strong>Moonbeam:</strong> Tương thích EVM, cho phép deploy smart contract Ethereum dễ dàng. <strong>Astar:</strong> Hỗ trợ cả EVM lẫn WebAssembly, thu hút nhiều dự án từ Nhật Bản.</p><h2>Chuyển đổi sang Coretime</h2><p>Polkadot đang chuyển sang mô hình coretime mới, thay thế hệ thống đấu giá parachain slot để dễ tiếp cận hơn cho các dự án nhỏ.</p>",
    "excerpt": "Kiến trúc đa chuỗi của Polkadot đang tạo ra một hệ sinh thái blockchain phong phú, nơi các parachain chuyên biệt hoạt động song song.",
    "category": "Altcoin",
    "coverImageUrl": "https://images.unsplash.com/photo-1516245834210-c4c142787335?w=800&q=80",
    "publishedAt": "2024-07-08T00:00:00+00:00"
  },
  {
    "title": "Layer 2 Chiến Tranh: Arbitrum, Optimism, Base và zkSync Cạnh Tranh Khốc Liệt",
    "content": "<p>Năm 2024-2025 chứng kiến cuộc chiến khốc liệt nhất trong lịch sử Layer 2 Ethereum, với các giao thức hàng đầu đang tung ra hàng loạt chiến lược để thu hút TVL và người dùng.</p><h2>Arbitrum: Anh cả vẫn giữ ngôi đầu</h2><p>Arbitrum dẫn đầu thị trường L2 với TVL vượt 15 tỷ USD. Hệ sinh thái Arbitrum One và Arbitrum Nova phục vụ cả nhu cầu DeFi lẫn gaming. Token ARB được phân phối qua airdrop lớn nhất lịch sử.</p><h2>Base: Coinbase tham chiến</h2><p>Base – L2 do Coinbase xây dựng trên OP Stack – đã tạo bất ngờ lớn với tốc độ phát triển chóng mặt, thu hút cả người dùng mới lẫn dự án lớn nhờ thương hiệu Coinbase.</p><h2>zkSync: Công nghệ ZK và tương lai L2</h2><p>ZK-Rollup với bảo mật cao hơn về mặt lý thuyết được kỳ vọng là nền tảng tương lai, dù phức tạp hơn để phát triển ứng dụng.</p>",
    "excerpt": "Thị trường Layer 2 Ethereum đang bước vào giai đoạn cạnh tranh quyết liệt nhất từ trước đến nay, với hàng tỷ USD thanh khoản bị tranh giành.",
    "category": "Ethereum",
    "coverImageUrl": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    "publishedAt": "2024-09-15T00:00:00+00:00"
  },
  {
    "title": "Solana Trỗi Dậy: Thách Thức Ngôi Vị 'Ethereum Killer'",
    "content": "<p>Sau chuỗi ngày khó khăn do sự sụp đổ của FTX, Solana đã có màn hồi sinh ngoạn mục, vươn lên trở thành blockchain Layer 1 được sử dụng nhiều nhất bên ngoài Ethereum.</p><h2>Số liệu ấn tượng</h2><p>Solana hiện xử lý hơn 50,000 giao dịch mỗi giây trong điều kiện tải cao, với phí trung bình dưới $0.001 mỗi giao dịch. Hệ sinh thái DeFi trên Solana đã vượt 10 tỷ USD TVL.</p><h2>Saga Phone và chiến lược tiêu dùng</h2><p>Solana Mobile đã tạo ra bước đột phá với chiến lược phần cứng, tạo ra cộng đồng người dùng crypto native trên mobile.</p><h2>Meme coins và NFT</h2><p>Các bộ sưu tập như Mad Lads, Tensorians đã tạo ra cộng đồng trung thành và khối lượng giao dịch khổng lồ trên Solana.</p>",
    "excerpt": "Với tốc độ giao dịch vượt trội và phí cực thấp, Solana đang thu hút làn sóng ứng dụng và người dùng mới với tốc độ chưa từng thấy.",
    "category": "Altcoin",
    "coverImageUrl": "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=800&q=80",
    "publishedAt": "2024-10-20T00:00:00+00:00"
  },
  {
    "title": "Ethereum Sau Merge: Hành Trình Chuyển Đổi Sang Proof of Stake",
    "content": "<p>Hai năm sau sự kiện The Merge – bước chuyển lịch sử của Ethereum từ Proof of Work sang Proof of Stake – hệ sinh thái ETH đã có những bước phát triển vượt bậc về cả kỹ thuật lẫn kinh tế.</p><h2>Những thay đổi căn bản</h2><p>Kể từ khi chuyển sang PoS, Ethereum đã tiêu thụ ít hơn 99.95% năng lượng so với trước đây. Lượng ETH được staking hiện đã vượt 30 triệu ETH (tương đương 25% tổng cung).</p><h2>EIP-1559 và Deflationary ETH</h2><p>Kết hợp với cơ chế đốt phí EIP-1559, Ethereum đã trở thành tài sản giảm phát trong nhiều giai đoạn. Tổng lượng ETH bị đốt đã vượt 3 triệu ETH.</p><h2>Layer 2 bùng nổ</h2><p>Arbitrum, Optimism, Base và zkSync đã cạnh tranh quyết liệt để thu hút người dùng, với tổng TVL vượt 40 tỷ USD trong thời điểm đỉnh cao.</p>",
    "excerpt": "Nhìn lại hành trình Ethereum sau sự kiện Merge lịch sử và những gì đã thay đổi trong hệ sinh thái blockchain lớn nhất thế giới.",
    "category": "Ethereum",
    "coverImageUrl": "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800&q=80",
    "publishedAt": "2024-11-28T00:00:00+00:00"
  },
  {
    "title": "Bitcoin Vượt Mốc 100,000 USD: Cột Mốc Lịch Sử Của Tiền Mã Hóa",
    "content": "<p>Ngày 4 tháng 12 năm 2024 sẽ mãi được ghi vào lịch sử khi Bitcoin – đồng tiền mã hóa lớn nhất thế giới – lần đầu tiên vượt qua mốc 100,000 USD/BTC. Sự kiện này không chỉ là một cột mốc kỹ thuật mà còn là minh chứng cho sức mạnh ngày càng tăng của thị trường crypto toàn cầu.</p><h2>Những yếu tố thúc đẩy giá Bitcoin</h2><p><strong>ETF Bitcoin được phê duyệt:</strong> Việc SEC Mỹ chính thức phê duyệt các quỹ ETF Bitcoin giao ngay đã mở ra dòng vốn khổng lồ từ các nhà đầu tư tổ chức. Chỉ trong vài tuần đầu sau khi ra mắt, các ETF này đã hút về hàng tỷ USD.</p><p><strong>Halving Bitcoin 2024:</strong> Sự kiện halving diễn ra vào tháng 4 năm 2024 đã cắt giảm phần thưởng đào coin từ 6.25 BTC xuống còn 3.125 BTC mỗi block, tạo ra áp lực cung giảm đáng kể.</p><p><strong>Môi trường vĩ mô thuận lợi:</strong> Fed đã bắt đầu chu kỳ cắt giảm lãi suất, khiến các tài sản rủi ro như Bitcoin trở nên hấp dẫn hơn.</p><h2>Phản ứng của thị trường</h2><p>Sau khi Bitcoin phá vỡ ngưỡng 100,000 USD, toàn bộ thị trường crypto bùng nổ. Ethereum tăng vọt lên 4,000 USD, trong khi nhiều altcoin ghi nhận mức tăng hai con số chỉ trong vài giờ.</p>",
    "excerpt": "Bitcoin lần đầu tiên trong lịch sử chạm mốc 100,000 USD, mở ra một kỷ nguyên mới cho tiền mã hóa toàn cầu.",
    "category": "Bitcoin",
    "coverImageUrl": "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80",
    "publishedAt": "2024-12-05T00:00:00+00:00"
  },
  {
    "title": "Phân Tích: Tại Sao Chu Kỳ Bull Run 2024-2025 Khác Mọi Chu Kỳ Trước",
    "content": "<p>Chu kỳ 2024-2025 đang thể hiện những nét khác biệt căn bản so với những gì chúng ta đã thấy trước đây.</p><h2>Sự tham gia của tổ chức</h2><p>Đây là lần đầu tiên trong lịch sử Bitcoin, các quỹ ETF giao ngay được phê duyệt tại Mỹ, mở ra dòng vốn hàng nghìn tỷ USD từ các nhà đầu tư tổ chức trước đây không thể mua Bitcoin trực tiếp.</p><h2>Quy định rõ ràng hơn</h2><p>EU với MiCA, các quốc gia ở Trung Đông và châu Á đang tạo ra môi trường pháp lý thuận lợi và rõ ràng hơn cho crypto.</p><h2>Bài học bất biến</h2><p>Dù có nhiều điểm khác biệt tích cực, chu kỳ này vẫn không miễn nhiễm với tâm lý FOMO. DCA (Dollar Cost Averaging) vẫn là chiến lược hiệu quả nhất cho đại đa số nhà đầu tư cá nhân.</p>",
    "excerpt": "So sánh chu kỳ tăng giá hiện tại với các chu kỳ 2013, 2017 và 2021 – những điểm tương đồng và khác biệt quan trọng mà nhà đầu tư cần biết.",
    "category": "Phân tích",
    "coverImageUrl": "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800&q=80",
    "publishedAt": "2024-12-20T00:00:00+00:00"
  },
  {
    "title": "DeFi 2025: Khi Tài Chính Phi Tập Trung Gặp Thế Giới Thực",
    "content": "<p>Nếu DeFi năm 2020-2021 là thời kỳ 'mùa hè DeFi' đầy hào hứng và rủi ro, thì DeFi năm 2025 đang thể hiện sự trưởng thành với những bước phát triển căn cơ và bền vững hơn.</p><h2>Real World Assets (RWA) – Xu hướng dẫn đầu</h2><p>Tokenization tài sản thực đang là xu hướng nóng nhất trong DeFi hiện tại. Các giao thức như Maple Finance, Centrifuge và MakerDAO đã tiên phong đưa trái phiếu kho bạc Mỹ lên blockchain. Thị trường tokenized Treasuries đã đạt giá trị hơn 2 tỷ USD, với BlackRock và Franklin Templeton tham gia.</p><h2>Uniswap v4 và AMM thế hệ mới</h2><p>Uniswap v4 với cơ chế Hooks đã mở ra khả năng tùy biến vô hạn cho các nhà phát triển, cho phép xây dựng logic tùy chỉnh trên nền tảng thanh khoản của Uniswap.</p><h2>Thách thức về quy định</h2><p>Vụ kiện của SEC với Uniswap Labs và câu hỏi về DAO là những vấn đề nóng DeFi đang đối mặt.</p>",
    "excerpt": "DeFi đang bước vào giai đoạn trưởng thành khi các giao thức lớn tích hợp tài sản thực (RWA) và mở rộng sang thị trường truyền thống.",
    "category": "DeFi",
    "coverImageUrl": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    "publishedAt": "2025-01-10T00:00:00+00:00"
  },
  {
    "title": "Stablecoin Toàn Cầu: Cuộc Cách Mạng Thanh Toán Xuyên Biên Giới",
    "content": "<p>Trong khi phần lớn người trong thị trường crypto tập trung vào đầu cơ, stablecoin đang âm thầm thực hiện một cuộc cách mạng thực sự trong lĩnh vực thanh toán toàn cầu.</p><h2>Tại sao stablecoin đang bùng nổ</h2><p>Tổng cung stablecoin đã vượt 170 tỷ USD, với USDT của Tether và USDC của Circle chiếm phần lớn thị trường. Hàng ngày, giá trị giao dịch stablecoin vượt qua cả Visa và Mastercard cộng lại.</p><h2>Tại các nước đang phát triển</h2><p>Người dân Venezuela và Argentina sử dụng USDT như một cách lưu trữ giá trị và nhận kiều hối. Một giao dịch chuyển 1,000 USD từ Mỹ về Nigeria qua crypto tốn chưa đến $1, thay vì $50-100 qua dịch vụ truyền thống.</p><h2>Cuộc chiến quy định</h2><p>Mỹ đang xây dựng luật stablecoin, EU đã có MiCA, trong khi một số quốc gia thậm chí muốn cấm hoàn toàn loại tài sản này.</p>",
    "excerpt": "Stablecoin đang thay đổi cách tiền được chuyển giữa các quốc gia, đặc biệt tại các thị trường mới nổi với tiền tệ không ổn định.",
    "category": "Tin tức",
    "coverImageUrl": "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800&q=80",
    "publishedAt": "2025-01-25T00:00:00+00:00"
  },
  {
    "title": "NFT 2025: Từ Ảnh JPEG Đến Tài Sản Văn Hóa Số",
    "content": "<p>Sau thời kỳ bong bóng 2021-2022, thị trường NFT đang trải qua quá trình tái cơ cấu sâu sắc và trở nên thực tế hơn.</p><h2>Những ứng dụng thực tế</h2><p><strong>Vé sự kiện:</strong> Ticketmaster và các startup như GUTS Tickets triển khai vé NFT để chống vé giả, đảm bảo doanh thu về tay nghệ sĩ.</p><p><strong>Âm nhạc:</strong> Royal.io và Sound.xyz cho phép fan mua cổ phần trong doanh thu bản quyền âm nhạc của nghệ sĩ.</p><p><strong>Gaming:</strong> Games như Axie Infinity, Gods Unchained đang tích hợp NFT theo cách tinh tế hơn, tập trung vào trải nghiệm thực sự.</p><h2>Blue-chip vẫn tồn tại</h2><p>CryptoPunks và Bored Ape Yacht Club dù giảm giá mạnh nhưng vẫn duy trì vị thế văn hóa độc đáo.</p>",
    "excerpt": "Thị trường NFT đã trải qua cuộc thanh lọc lớn và đang tái sinh với những ứng dụng thực tế hơn: vé sự kiện, bản quyền âm nhạc, gaming.",
    "category": "NFT",
    "coverImageUrl": "https://images.unsplash.com/photo-1644361566696-3d442b5b482a?w=800&q=80",
    "publishedAt": "2025-02-05T00:00:00+00:00"
  },
  {
    "title": "Crypto Việt Nam 2025: Cơ Hội và Thách Thức Trong Kỷ Nguyên Quy Định",
    "content": "<p>Việt Nam là một trong những quốc gia có tỷ lệ người dân sở hữu và giao dịch tiền mã hóa cao nhất Đông Nam Á, nhưng bối cảnh pháp lý vẫn còn nhiều điểm mù.</p><h2>Thực trạng thị trường</h2><p>Việt Nam có khoảng 20 triệu người sở hữu crypto – một trong những tỷ lệ cao nhất thế giới so với dân số. Người Việt đặc biệt ưa thích Bitcoin, Ethereum và các đồng coin có cộng đồng Việt Nam mạnh.</p><h2>Khung pháp lý đang hình thành</h2><p>Chính phủ Việt Nam đã giao Bộ Tài chính nghiên cứu xây dựng khung pháp lý cho tài sản ảo, cân bằng giữa khuyến khích đổi mới và bảo vệ nhà đầu tư.</p><h2>Cơ hội cho startup Việt</h2><p>Sky Mavis (Axie Infinity), KardiaChain, Coin98 và Ancient8 là những cái tên đang được cộng đồng quốc tế chú ý và theo dõi.</p>",
    "excerpt": "Thị trường crypto Việt Nam đang đứng trước cột mốc quan trọng khi chính phủ xây dựng khung pháp lý mới, tạo ra cả cơ hội lẫn thách thức cho nhà đầu tư.",
    "category": "Tin tức",
    "coverImageUrl": "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80",
    "publishedAt": "2025-02-20T00:00:00+00:00"
  },
  {
    "title": "AI + Blockchain: Bộ Đôi Công Nghệ Đang Định Hình Tương Lai",
    "content": "<p>Hai xu hướng công nghệ lớn nhất của thập kỷ – AI và blockchain – đang bắt đầu hội tụ, tạo ra những ứng dụng hoàn toàn mới.</p><h2>Proof of Humanity và chống deepfake</h2><p>Khi AI có thể tạo ra video và giọng nói giả mạo hoàn hảo, blockchain cung cấp giải pháp xác minh danh tính không thể làm giả. Worldcoin của Sam Altman sử dụng quét tròng mắt để tạo 'digital passport' trên blockchain, chứng minh người dùng là con người thật.</p><h2>Thị trường GPU phi tập trung</h2><p>Các mạng lưới như Render Network, Akash và io.net đang tạo ra thị trường thuê GPU phi tập trung, kết nối người có GPU nhàn rỗi với các công ty AI cần sức mạnh tính toán.</p><h2>AI Agents và DeFi</h2><p>AI agents giao dịch tự động trên DeFi đang là xu hướng hot, dù cũng đầy rủi ro khi agent có thể bị hack hoặc hoạt động sai lệch.</p>",
    "excerpt": "Sự kết hợp giữa trí tuệ nhân tạo và blockchain đang tạo ra các ứng dụng đột phá trong xác minh danh tính, quản lý dữ liệu và thị trường compute.",
    "category": "Tin tức",
    "coverImageUrl": "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    "publishedAt": "2025-03-01T00:00:00+00:00"
  },
  {
    "title": "Phân Tích Kỹ Thuật: Bitcoin Và Các Ngưỡng Giá Quan Trọng Cần Theo Dõi",
    "content": "<p>Sau khi phá vỡ mọi kỷ lục lịch sử, Bitcoin đang ở một vùng giá hoàn toàn mới. Dưới đây là những chỉ báo và vùng giá quan trọng nhất cần theo dõi.</p><h2>Các vùng hỗ trợ quan trọng</h2><p><strong>Realized Price:</strong> Giá trung bình mà tất cả Bitcoin trên thị trường được mua lần cuối. Khi giá spot cao hơn Realized Price, phần lớn coin đang có lãi – tín hiệu thị trường tích cực.</p><p><strong>200-week Moving Average:</strong> Trong lịch sử, đây luôn là vùng hỗ trợ mạnh nhất trong các bear market.</p><h2>Chỉ báo on-chain đáng chú ý</h2><p><strong>MVRV Ratio:</strong> Cho biết Bitcoin đang định giá cao hay thấp so với 'giá trị thực'. MVRV > 3 thường là cảnh báo thị trường quá nóng.</p><p><strong>Exchange Inflow/Outflow:</strong> Khi lượng BTC rút khỏi sàn tăng cao, đó thường là tín hiệu tích cực – hodler đang tích lũy.</p>",
    "excerpt": "Phân tích kỹ thuật chuyên sâu về các vùng hỗ trợ, kháng cự và chỉ báo on-chain quan trọng nhất hiện tại của Bitcoin.",
    "category": "Phân tích",
    "coverImageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    "publishedAt": "2025-03-15T00:00:00+00:00"
  }
];

export async function seedIfEmpty() {
  try {
    const [{ value }] = await db.select({ value: count() }).from(postsTable);
    if (Number(value) > 0) return;

    await db.insert(postsTable).values(
      SEED_POSTS.map((p) => ({
        title: p.title,
        content: p.content,
        excerpt: p.excerpt ?? null,
        category: p.category ?? null,
        coverImageUrl: p.coverImageUrl ?? null,
        publishedAt: new Date(p.publishedAt),
      }))
    );
    console.log(`Seeded ${SEED_POSTS.length} posts into empty database.`);
  } catch (err) {
    console.error("Failed to seed database:", err);
  }
}