import { LegalPage } from "../legal-page";

const title = "Uống có trách nhiệm";
export const metadata = { title: `${title} | HUDA` };

export default function ResponsibleDrinkingPage() {
  return (
    <LegalPage
      title={title}
      intro="Bạn không cần uống để chung vui. Nếu chọn uống, hãy nghĩ trước về sức khỏe của mình và sự an toàn của những người xung quanh."
      notice="Đã uống rượu bia, không lái xe."
      sections={[
        {
          id: "nguyen-tac",
          title: "Điều cần ghi nhớ",
          content: (
            <ul>
              <li>Không uống rượu bia khi chưa đủ 18 tuổi hoặc khi đang mang thai.</li>
              <li>
                Uống ít hơn giúp giảm nguy cơ, nhưng ngay cả lượng nhỏ cũng có thể gây hại cho sức
                khỏe.
              </li>
              <li>
                Tôn trọng người chọn không uống. Đừng mời ép hoặc biến việc uống thành thử thách.
              </li>
            </ul>
          ),
        },
        {
          id: "huong-dan",
          title: "Lên kế hoạch trước buổi gặp",
          content: (
            <ul>
              <li>Chọn đồ uống không cồn nếu bạn sẽ lái xe.</li>
              <li>
                Nếu định uống, hãy đặt xe hoặc đi cùng người không uống. Áp dụng cả khi đi xe máy.
              </li>
              <li>Nếu lo lắng về thói quen uống của mình, hãy trao đổi với nhân viên y tế.</li>
            </ul>
          ),
        },
        {
          id: "nguon-tham-khao",
          title: "Nguồn tham khảo",
          content: (
            <ul>
              <li>
                <a href="https://www.who.int/news-room/fact-sheets/detail/alcohol">
                  WHO: Rượu bia và sức khỏe (tiếng Anh)
                </a>
              </li>
            </ul>
          ),
        },
      ]}
    />
  );
}
