import douane from '../assets/douane.jpg';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="container text-center my-5">
      <div className="bg-white rounded shadow-sm p-3 mx-auto">
        <img
          src={douane}
          alt="Bannière Douane"
          className="img-fluid rounded shadow-sm mb-4"
          style={{ height: '350px', width: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="container my-4 p-4 bg-white rounded shadow-sm mx-auto" style={{ width: '400px' }}>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
