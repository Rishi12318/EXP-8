import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('token')) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const fetchProtectedData = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await api.get('/protected');
      setApiData(response.data);
    } catch (requestError) {
      const status = requestError.response?.status;

      if (status === 403) {
        setError('Access Denied');
      } else if (status === 401) {
        setError('Session expired. Please login again.');
      } else {
        setError(requestError.response?.data?.message || 'Failed to fetch protected data.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    navigate('/', { replace: true });
  };

  return (
    <div className="dashboard-page py-4 py-md-5">
      <Container maxWidth="md">
        <Card className="shadow-sm border-0">
          <CardContent className="p-4 p-md-5">
            <Stack direction="row" justifyContent="space-between" alignItems="center" className="mb-3">
              <Typography variant="h4" component="h1" className="fw-bold">
                Dashboard
              </Typography>
              <Chip color="success" label="Authenticated" />
            </Stack>

            <Typography variant="body1" color="text.secondary" className="mb-4">
              This page is protected and only accessible with a valid JWT token.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} className="mb-4">
              <Button variant="contained" onClick={fetchProtectedData} disabled={isLoading}>
                {isLoading ? 'Fetching...' : 'Fetch Protected Data'}
              </Button>
              <Button variant="outlined" color="error" onClick={handleLogout}>
                Logout
              </Button>
            </Stack>

            {error && (
              <Alert severity={error === 'Access Denied' ? 'warning' : 'error'} className="mb-3">
                {error}
              </Alert>
            )}

            {apiData && (
              <Box className="response-box mt-2">
                <Typography variant="subtitle1" className="fw-semibold mb-2">
                  Protected API Response
                </Typography>
                <pre className="mb-0">{JSON.stringify(apiData, null, 2)}</pre>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>
    </div>
  );
};

export default Dashboard;