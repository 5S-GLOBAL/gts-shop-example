import { redirect } from 'next/navigation';
import ProfileProvider from '../../components/ProfileProvider';
import Customer from '../../components/Customer';

export default async function ProfilePage() {
  return (
    <ProfileProvider>
      {(profile) => {
        if (!profile) {
          redirect('/');
        }

        return (
          <div
            style={{
              maxWidth: 480,
              margin: '40px auto',
              padding: 24,
              border: '1px solid #eee',
              borderRadius: 8,
            }}
          >
            <Customer />

            <h1>Профиль</h1>
            <div>
              <b>ID:</b> {profile.id}
            </div>
            <div>
              <b>Имя:</b> {profile.first_name}
            </div>
            <div>
              <b>Email:</b> {profile.email}
            </div>
            <div>
              <b>Телефон:</b> {profile.phone}
            </div>
          </div>
        );
      }}
    </ProfileProvider>
  );
}
