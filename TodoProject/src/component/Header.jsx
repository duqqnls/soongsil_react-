import "./Header.css";

const Header = () => {
    const today = new Date();
    return (
        <div className="Header">
            <p className="header_subtitle">YEOBIN'S DAILY</p>
            <h3>오늘의 할 일</h3>
            <h2>{today.toDateString()}</h2>
            <p className="header_desc">
                오늘의 계획을 기록하다.
            </p>
        </div>
    );
};

export default Header;