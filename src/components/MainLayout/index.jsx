import './MainLayout.scss'

const MainLayout = ({ titulo, children }) => {
    return (
        <div className="main-layout">
            <h1 className="header">{titulo}</h1>
            <hr className="divider" />
            {children}
        </div>
    )
}

export default MainLayout