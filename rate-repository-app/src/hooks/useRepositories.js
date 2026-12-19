import { useState, useEffect } from 'react';

const useRepositories = () => {
  const [repositories, setRepositories] = useState();
  const [loading, setLoading] = useState(true);

  const fetchRepositories = async () => {
    setLoading(true);
    const response = await fetch('http://192.168.1.9:5000/api/repositories');
    // console.log('Response status:', response.status, response);
    if (!response.ok) {
      // console.error('Failed to fetch repositories:', response.statusText);
      throw new Error('Failed to fetch repositories');
    }
    setLoading(false);
    const data = await response.json();
    setRepositories(data);
  }

  useEffect(() => {
    fetchRepositories()
  },[])

  return {repositories, loading, refetch: fetchRepositories};
}

export default useRepositories;