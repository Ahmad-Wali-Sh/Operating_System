import LoginPage from '../auth/pages/LoginPage'
import useUser from '../store/useUser'

function ProtectedRoute({element}) {
    const { user } = useUser()

    if (user.id) {
        return element
    }
    else {
        return <LoginPage />
        
    }
}

export default ProtectedRoute