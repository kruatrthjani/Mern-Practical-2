import { Typography ,Box} from '@mui/material'
import NoData from '../../public/no-data.jpg'
export default function NoDataFound({fallbackText}){
    return(
        <Box sx={{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",flexDirection:"column"}}>
            <img src={NoData} height="50%" width="50%"/>
            <Typography>{fallbackText}</Typography>
        </Box>
    )
}