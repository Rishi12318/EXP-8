import { useEffect, useState } from 'react';
import { Alert, Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await api.post('/login', { username, password });
      const token = response.data?.token || response.data?.jwt || response.data?.accessToken;

      if (!token) {
        throw new Error('Token missing in login response');
      }

      sessionStorage.setItem('token', token);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      const status = requestError.response?.status;

      if (status === 401) {
        setError('Invalid username or password.');
      } else {
        setError(requestError.response?.data?.message || 'Login failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Box className="decor-orb orb-left" />
      <Box className="decor-orb orb-right" />
      <div className="container d-flex justify-content-center align-items-center min-vh-100 px-3">
        <Card className="auth-card shadow-lg border-0">
          <CardContent className="p-4 p-md-5">
            <Typography variant="h4" component="h1" className="fw-bold mb-2 text-center">
              Welcome Back
            </Typography>
            <Typography variant="body1" color="text.secondary" className="text-center mb-4">
              Sign in to access your protected dashboard
            </Typography>

            {error && (
              <Alert severity="error" className="mb-3">
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Username"
                margin="normal"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                autoComplete="username"
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                className="mt-4"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Login'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;