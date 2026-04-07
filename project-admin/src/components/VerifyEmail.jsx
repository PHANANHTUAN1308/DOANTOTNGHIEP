import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import auth from '../service/AuthService';
import { Container, Box, Typography, Link, Paper } from '@mui/material';

const VerifyEmail = () => {
    const { code } = useParams();
    const [message, setMessage] = useState('Verifying your email...');

    const handleVerification = async (verificationCode) => {
        try {
            const response = await auth.verifyEmail(verificationCode);
            setMessage('Verification successful! You can now log in.');
        } catch (error) {
            console.error('Email verification failed', error);
            if (error.response && error.response.data.message) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Email verification failed. Please try again.');
            }
        }
    };

    useEffect(() => {
        if (code) {
            handleVerification(code);
        } else {
            setMessage('Invalid verification code.');
        }
    }, [code]);

    return (
        <Container component={Paper} sx={{ padding: 4, mt: 8 }} maxWidth="sm">
            <Box>
                <Typography variant="h4" gutterBottom>
                    Email Verification
                </Typography>
                <Typography variant="body1" paragraph>
                    {message}
                </Typography>
                {message === 'Verification successful! You can now log in.' && (
                    <Link href="/login" color="primary" underline="none">
                        Go to Login
                    </Link>
                )}
            </Box>
        </Container>
    );
};

export default VerifyEmail;
