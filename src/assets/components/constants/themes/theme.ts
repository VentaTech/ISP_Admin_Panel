import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { typography } from "../typography";
import { colors } from './colors';



let theme = createTheme({
  typography,
  palette: {
    mode: 'dark', 
    primary: {
      main:colors.brand.porcelain,
      contrastText:colors.text.primary 
    },
    secondary: {
      main: colors.brand.balticBlue
    },
    background: {
      default: colors.surface.background,
      paper:  colors.surface.paper
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary
    },
   
    divider: colors.border.subtle
  },

  components: {

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.brand.balticBlue, // 0.95 opacity navy
          backdropFilter: 'blur(8px)', // Adds a nice glass effect
          boxShadow: 'none',
      
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: colors.surface.paper, 
          backdropFilter: 'blur(4px)',
          border: `1px solid ${colors.border.subtle}`,
          boxShadow: colors.shadows.card,
          borderRadius: '12px',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: colors.shadows.buttonGlow, // Gold glow on hover
            borderColor:colors.surface.subtle,
          },
        },
      },
    },
  
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: colors.surface.background,
          color: colors.text.secondary,
          fontWeight: 'bold',
          '&:hover': {
            backgroundColor:colors.interaction.primaryHover,
            boxShadow: colors.shadows.buttonGlow,
          },
        },
        outlinedPrimary: {
          borderColor: colors.border.subtle,
          color: colors.text.secondary,
          '&:hover': {
            backgroundColor: colors.interaction.primaryHover,
            borderColor: colors.shadows.buttonGlow,
          },
        },
      },
    },
   
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          scrollPaddingTop: "80px",
        },
      },
    },
  
  },
});

theme = responsiveFontSizes(theme);

export default theme;