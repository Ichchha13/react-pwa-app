import { 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Box 
} from "@mui/material";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <Typography variant="h3" sx={{ mb: 4, fontWeight: "bold" }}>
        React PWA App
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {[
          { title: "Fast", desc: "Loads instantly" },
          { title: "Offline", desc: "Works without internet" },
          { title: "Installable", desc: "Can install app" }
        ].map((item, index) => (
          <Grid key={index} xs={12} sm={6} md={3}>
            <Card
              sx={{
                background: "#1e293b",
                color: "white",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 25px rgba(0,0,0,0.7)"
                }
              }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  {item.title}
                </Typography>
                <Typography sx={{ opacity: 0.8 }}>
                  {item.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Button
        variant="contained"
        sx={{
          mt: 5,
          px: 4,
          py: 1.5,
          borderRadius: "10px",
          background: "linear-gradient(45deg, #3b82f6, #06b6d4)",
          fontWeight: "bold",
          "&:hover": {
            background: "linear-gradient(45deg, #2563eb, #0891b2)"
          }
        }}
        onClick={() => alert("Button working")}
      >
        CLICK ME
      </Button>
    </Box>
  );
}

export default App;