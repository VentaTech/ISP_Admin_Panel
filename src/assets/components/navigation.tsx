import { Box, Typography } from "@mui/material";
import { colors } from "./constants/themes/colors";
interface Navlinks{
    title:string;
    link:string
}
export default function Navbar(){
    return(
<>
        <Box sx={{display:'flex',flexDirection:"column",backgroundColor:colors.brand.balticBlue,height:"100vh",width:"280px"}}>
            <Typography variant="h3" color={colors.text.onPrimary}>VENTA</Typography>
                        
        </Box>
        </>
    )

}