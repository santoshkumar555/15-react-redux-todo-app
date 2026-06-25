const styles = {
    wrap: "mb-5",
    title: "text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900",
    accent: "text-sky-600",
};

const Header = () => {
    return (
        <div className={styles.wrap}>
            <h1 className={styles.title}>
                My <span className={styles.accent}>Todo</span> List
            </h1>
        </div>
    );
};

export default Header;
