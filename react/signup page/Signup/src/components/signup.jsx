// import * as React from 'react';
// import { AppProvider } from '@toolpad/core/AppProvider';
// import { SignInPage } from '@toolpad/core/SignInPage';
// import { useTheme } from '@mui/material/styles';

// // preview-start
// const providers = [{ id: 'credentials', name: 'Email and Password' }];
// // preview-end

// const signIn = async (provider, formData) => {
//   const promise = new Promise((resolve) => {
//     setTimeout(() => {
//       alert(
//         `Signing in with "${provider.name}" and credentials: ${formData.get('email')}, ${formData.get('password')}`,
//       );
//       resolve();
//     }, 300);
//   });
//   return promise;
// };

// export default function CredentialsSignInPage() {
//   const theme = useTheme();
//   return (
//     // preview-start
//     <AppProvider theme={theme}>
//       <SignInPage
//         signIn={signIn}
//         providers={providers}
//         slotProps={{ emailField: { autoFocus: false }, form: { noValidate: true } }}
//       />
//     </AppProvider>
//     // preview-end
//   );
// }




import React, { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import "./signup.css"

export default function SignupForm() {
  // Step 1: State for input values
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Step 2: Validation states
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Step 3: Real-time validation handlers
  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    if (value.length < 5) {
      setUsernameError("Username must be at least 5 characters");
    } else {
      setUsernameError("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.length < 8) {
      setPasswordError("Password must be at least 8 characters");
    } else {
      setPasswordError("");
    }
  };

  // Step 4: Check overall form validity
  const isFormValid = username.length >= 3 && password.length >= 8;

  // Step 5: Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered successfully!`);
  };

  return (
   
      <Box display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#0a0909ff">

      <Paper className="boxx" elevation={4} sx={{ p: 4, width: 350, borderRadius: 3, }} style={{background:"red"}} >
        <Typography variant="h5" textAlign="center" mb={3}>
          Sign Up
        </Typography>
        <form onSubmit={handleSubmit} >
          <TextField className="TextField"
            label="Username"
            variant="outlined"
            fullWidth
            value={username}
            onChange={handleUsernameChange}
            error={!!usernameError}
            helperText={usernameError}
             
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={handlePasswordChange}
            error={!!passwordError}
            helperText={passwordError}
            
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={!isFormValid}
            sx={{ mt: 2 }}
          >
            Register
          </Button>
        </form>
    
      </Paper>
      
 </Box>
  );
}



