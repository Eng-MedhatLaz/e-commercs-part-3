import React, { useEffect, useState } from 'react';

const Profile = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    if (!user) {
        return <div className="container mt-4">❌ لا يوجد مستخدم مسجل حالياً</div>;
    }

    return (
        <div className="container mt-4">
            <h2>👤 الملف الشخصي</h2>
            <div className="card p-3" style={{ maxWidth: '400px' }}>
                <img
                    src={user.image}
                    alt="User"
                    className="img-fluid rounded mb-3"
                    style={{ width: '150px' }}
                />
                <h4>الاسم: {user.name}</h4>
                <p>البريد الإلكتروني: {user.email}</p>
            </div>
        </div>
    );
};

export default Profile;
