import { useRef, useState } from "react";

const A = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const cats = [
  ["53948.svg", "소설"],
  ["e2ddb.svg", "에세이"],
  ["5f971.svg", "인문·사회"],
  ["351f6.svg", "경제·경영"],
  ["0bb23.svg", "자기계발"],
  ["1f6f2.svg", "어린이"],
  ["787b1.svg", "만화"],
  ["b2687.svg", "전체 테마"],
];
const books = [
  ["비가 머무는 책방", "서윤 · 예시 도서", "비 오는 날 읽는 책", "78d83.png", "#e9eff6"],
  ["느린 날의 기록", "노을 · 예시 도서", "잠시 쉬어가고 싶은 날", "7ad35.png", "#f1ede4"],
  ["오늘도 한 걸음", "오하늘 · 예시 도서", "새로운 시작을 응원해", "4481b.png", "#f8ebde"],
  ["우리들의 작은 숲", "김초록 · 예시 도서", "자연과 함께하는 이야기", "93b5f.png", "#e9efe6"],
  ["마음의 모양", "한마음 · 예시 도서", "마음을 들여다보는 시간", "d1f5d.png", "#f4e5e8"],
  ["별을 읽는 밤", "별하 · 예시 도서", "밤하늘 아래 읽는 책", "f9df8.png", "#e8eaf1"],
  ["다정한 문장들", "윤다정 · 예시 도서", "따뜻한 말이 필요한 날", "146ac.png", "#f6eee3"],
  ["여름의 조각", "강여름 · 예시 도서", "계절을 닮은 이야기", "8a210.png", "#e8f1ed"],
  ["푸른 시간", "이푸름 · 예시 도서", "고요한 오후의 독서", "282f3.png", "#e5edf4"],
  ["작은 용기", "최용기 · 예시 도서", "한 발 내딛고 싶은 날", "0e00a.png", "#f2e9df"],
  ["우리의 계절", "정우리 · 예시 도서", "함께여서 좋은 순간", "78d83.png", "#e9eff6"],
  ["매일의 발견", "박새봄 · 예시 도서", "일상의 반짝이는 장면", "4481b.png", "#f8ebde"],
] as const;
const menus = [
  ["도서 탐색", "전체 도서", "장르별", "신간", "인기", "대여가능"],
  ["추천·큐레이션", "이달의 추천", "테마 컬렉션", "연령별 추천", "취향 진단"],
  ["이용 안내", "대여 방법", "요금·기간", "반납·연체", "Q & A"],
  ["찾아가는 배송", "배송 지역 조회", "배송·수거 절차", "배송 일정"],
  ["고객센터", "공지사항", "1:1 문의", "전화·채팅", "이벤트"],
];

function Logo() {
  return (
    <a className="logo" href="#top">
      <b>우리집은도서관</b>
      <span>문 앞까지, 읽는 즐거움</span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false),
    [acc, setAcc] = useState(0);
  return (
    <header id="top">
      <div className="head">
        <Logo />
        <nav className="gnb">
          {menus.map((m) => (
            <a href={m[0] === "이용 안내" ? "#guide" : "#books"} key={m[0]}>
              {m[0]}
            </a>
          ))}
        </nav>
        <form className="head-search" onSubmit={(e) => e.preventDefault()}>
          <input aria-label="도서 검색" placeholder="도서 검색" />
          <button aria-label="검색">
            <img src={A("search.png")} alt="검색" />
          </button>
        </form>
        <button className="login">로그인</button>
        <button
          className="hamb"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <>
            <i
              style={open ? { transform: "translateY(7px) rotate(45deg)" } : undefined}
            />
            <i style={open ? { opacity: 0 } : undefined} />
            <i
              style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : undefined}
            />
          </>
        </button>
      </div>
      <div className="mega">
        <div>
          {<span />}
          {menus.map((m, i) => (
            <ul key={m[0]}>
              {m.slice(1).map((x, j) => (
                <li key={x}>
                  <a className={!i && j === 1 ? "on" : ""} href="#books">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <nav className={`mobile-nav ${open ? "open" : ""}`}>
        {menus.map((m, i) => (
          <section key={m[0]}>
            <button onClick={() => setAcc(acc === i ? -1 : i)}>
              {m[0]}
              <span>{acc === i ? "−" : "+"}</span>
            </button>
            {acc === i && (
              <ul>
                {m.slice(1).map((x) => (
                  <li key={x}>
                    <a href="#books" onClick={() => setOpen(false)}>
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </nav>
    </header>
  );
}
function Search({ id }: { id: string }) {
  return (
    <form className="search" onSubmit={(e) => e.preventDefault()}>
      <input id={id} aria-label="검색어" placeholder="도서명, 저자명을 입력하세요" />
      <button>검색</button>
    </form>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="hero-in">
        <div className="hero-copy">
          <b className="eyebrow">찾아가는 책 · 대여</b>
          <h1>
            원하는 책을 찾고,
            <br />집 앞에서 받아보세요
          </h1>
          <p>읽고 싶은 책을 찾고, 배송 가능 지역을 확인해 보세요.</p>
          <Search id="book-search" />
          <div className="tags">
            {["#베스트셀러", "#신간", "#에세이", "#자기계발"].map((x) => (
              <button key={x}>{x}</button>
            ))}
          </div>
        </div>
        <img className="hero-img" src={A("c18eb.png")} alt="햇살이 비치는 테이블 위 책과 머그컵" />
        <div className="delivery">
          <h2>우리 동네도 배송되나요?</h2>
          <p>주소를 입력해 배송 가능 지역을 확인해 보세요.</p>
          <Search id="address" />
          <a href="#guide">이용 방법 보기 →</a>
        </div>
      </div>
    </section>
  );
}
function Shortcuts() {
  return (
    <nav className="shortcuts">
      <div>
        {cats.map((c) => (
          <a href="#books" key={c[1]}>
            <span>
              <img src={A(c[0])} alt="" />
            </span>
            {c[1]}
          </a>
        ))}
      </div>
    </nav>
  );
}
function Title({ children, more = true }: { children: string; more?: boolean }) {
  return (
    <div className="title">
      <h2>{children}</h2>
      {more && <a href="#books">더보기 ›</a>}
    </div>
  );
}
type Book = (typeof books)[number];
function Card({ b, rank, reco = false }: { b: Book; rank?: number; reco?: boolean }) {
  return (
    <article className={`book ${reco ? "reco" : ""}`}>
      <div className="cover" style={{ background: b[4] }}>
        <img src={A(b[3])} alt={`${b[0]} 가상 도서 표지`} />
      </div>
      <div className="details">
        <em>{rank ? `${rank}위` : b[2]}</em>
        <h3>{b[0]}</h3>
        <p>{b[1]}</p>
        <span>대여 가능</span>
      </div>
    </article>
  );
}
function Recommend() {
  const [page, setPage] = useState(0),
    x = useRef(0),
    move = (n: number) => setPage((n + 3) % 3);
  return (
    <section className="recommend section-pad" id="books">
      <div className="content">
        <Title>이달의 추천</Title>
        <div
          className="viewport"
          onTouchStart={(e) => (x.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - x.current;
            if (Math.abs(d) > 40) move(page + (d < 0 ? 1 : -1));
          }}
        >
          <div className="slides" style={{ transform: `translateX(-${page * 100}%)` }}>
            {[0, 1, 2].map((p) => (
              <div className="slide" key={p}>
                {books.slice(p * 4, p * 4 + 4).map((b) => (
                  <Card b={b} reco key={b[0]} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="pages">
          <button onClick={() => move(page - 1)}>&lt; </button>
          {[0, 1, 2].map((p) => (
            <button className={page === p ? "on" : ""} onClick={() => setPage(p)} key={p}>
              {p + 1}
            </button>
          ))}
          <button onClick={() => move(page + 1)}> &gt;</button>
        </div>
      </div>
    </section>
  );
}
function Ranking() {
  const [tab, setTab] = useState(0),
    list = tab ? books.slice(6) : books.slice(0, 6);
  return (
    <section className="ranking section-pad">
      <div className="content">
        <Title>인기 대여 순위 · 신간</Title>
        <div className="tabs">
          <button className={!tab ? "on" : ""} onClick={() => setTab(0)}>
            인기 대여 순위
          </button>
          <button className={tab ? "on" : ""} onClick={() => setTab(1)}>
            신간
          </button>
        </div>
        <div className="rank-list">
          {list.map((b, i) => (
            <Card b={b} rank={i + 1} key={b[0]} />
          ))}
        </div>
      </div>
    </section>
  );
}
const steps = [
  [
    "01",
    "a1609.svg",
    "찾기",
    "검색·필터로 원하는 책 찾기",
    "도서명이나 저자로 원하는 책을 찾아보세요.",
  ],
  [
    "02",
    "935cf.svg",
    "신청",
    "배송 지역 확인 후 대여 신청",
    "주소를 확인하고 읽고 싶은 책을 신청하세요.",
  ],
  [
    "03",
    "86af7.svg",
    "받기",
    "집 앞에서 받고, 반납은 방문 수거",
    "문 앞에서 책을 받고 편리하게 반납하세요.",
  ],
];
function Guide() {
  const [moreHovered, setMoreHovered] = useState(false);
  return (
    <section className="guide section-pad" id="guide">
      <div className="content">
        <Title more={false}>이용 방법</Title>
        <div className="step-grid">
          {steps.map((s) => (
            <article key={s[0]}>
              <div>
                <b>{s[0]}</b>
                <img src={A(s[1])} alt="" />
              </div>
              <h3>{s[2]}</h3>
              <h4>{s[3]}</h4>
              <p>{s[4]}</p>
            </article>
          ))}
        </div>
        <div className="policy">
          {[
            ["대여 기간", "도서별 기간 확인"],
            ["요금", "도서별 대여료 확인"],
            ["반납 · 연체", "문 앞 수거 / 연체 안내"],
          ].map((x) => (
            <div key={x[0]}>
              <span>{x[0]}</span>
              <b>{x[1]}</b>
            </div>
          ))}
          <a
            href="#notice"
            onMouseEnter={() => setMoreHovered(true)}
            onMouseLeave={() => setMoreHovered(false)}
            style={{
              backgroundColor: moreHovered ? "#254f86" : undefined,
              color: moreHovered ? "#fff" : undefined,
              transition: "background-color 0.2s, color 0.2s",
            }}
          >
            자세히 보기
          </a>
        </div>
      </div>
    </section>
  );
}
const reviews = [
  ["3faa9.png", "문 앞에서 만나니 더 편해요.", "읽고 싶던 책을 집에서 받아 좋았어요."],
  ["aa907.png", "아이와 고르는 시간이 즐거워요.", "함께 읽을 책을 찾기가 한결 쉬워졌어요."],
  ["404dc.png", "다시 읽는 즐거움을 찾았어요.", "보고 싶던 책을 차근차근 읽고 있어요."],
];
const notices = [
  "배송 지역 확인 방법 안내",
  "대여·반납 이용 안내",
  "도서 검색 서비스 이용 안내",
  "개인정보처리방침 안내",
  "고객센터 문의 방법 안내",
];
function Community() {
  return (
    <section className="community section-pad" id="notice">
      <div className="content community-grid">
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title>이용 후기</Title>
          <div className="reviews" style={{ flex: 1 }}>
            {reviews.map((r, i) => (
              <article key={r[1]}>
                <img src={A(r[0])} alt="" />
                <div>
                  <b>★★★★★</b>
                  <h3>{r[1]}</h3>
                  <p>{r[2]}</p>
                  <small>독서*** · 2026.11.0{i + 1} · 예시 후기</small>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title>이벤트</Title>
          <article className="event" style={{ flex: 1 }}>
            <div>
              <img src={A("e2f27.png")} alt="책과 머그컵이 놓인 독서 공간" />
            </div>
            <section>
              <h3>함께 읽는 11월</h3>
              <p>좋아하는 책과 독서의 순간을 나눠요.</p>
              <small>
                2026.11.01 – 11.30
                <br />
                이벤트에서 참여 방법을 확인하세요.
              </small>
            </section>
          </article>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title>공지사항</Title>
          <ul className="notices" style={{ flex: 1 }}>
            {notices.map((n, i) => (
              <li
                key={n}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) auto",
                  alignItems: "start",
                }}
              >
                <a href="#notice" style={{ gridColumn: 1, gridRow: 1 }}>
                  {n}
                </a>
                <span style={{ gridColumn: 2, gridRow: 1 }}>2026.11.{25 - i}</span>
                <small style={{ gridColumn: "1 / -1", gridRow: 2 }}>
                  {[
                    "홈페이지 메인 상단에서 주소 검색후 배송 가능 지역을 확인해 보세요.",
                    "홈페이지 메인 하단에서 '신청' 이나 '받기' 페이지에서 확인 가능합니다.",
                    "페이지 상단의 검색 박스에서 도서명/저자명으로 검색 해볼 수 있습니다.",
                    "페이지 하단의 '개인정보처리방침' 페이지에서 확인할 수 있습니다.",
                    "페이지 하단의 연락처로 문의하거나 '1:1 문의' 페이지에서 확인해 보세요.",
                  ][i]}
                </small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <style>{`
        .social img {
          transition: filter 0.2s ease;
          cursor: pointer;
        }
        .social img:hover {
          filter: brightness(0.8) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
          transform: none;
        }
      `}</style>
      <div className="content foot-grid">
        <div>
          <Logo />
          <p>
            책이 필요한 순간,
            <br />
            가장 가까운 도서관.
          </p>
        </div>
        <div>
          <h2>고객센터</h2>
          <strong>031-0000-0000</strong>
          <p>연락처와 운영시간은 확인 후 안내합니다.</p>
          <a className="outline" href="#notice">
            1:1 문의
          </a>
        </div>
        <div>
          <h2>정책 · 안내</h2>
          {["이용약관", "개인정보처리방침", "이용 방법", "자주 묻는 질문"].map((x) => (
            <a href="#guide" key={x}>
              {x}
            </a>
          ))}
        </div>
        <div>
          <h2>SNS</h2>
          <section className="social">
            {["ec6df.svg", "38793.svg", "1dc4d.svg"].map((x) => (
              <img src={A(x)} alt="" key={x} />
            ))}
          </section>
        </div>
      </div>
      <div className="content copy">
        © 우리집은도서관. All rights reserved.
        
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Shortcuts />
        <Recommend />
        <Ranking />
        <Guide />
        <Community />
      </main>
      <Footer />
    </>
  );
}
