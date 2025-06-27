import {TextField, InputAdornment} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "./searchField.css";

export default function SearchField(
    {placeholder, value, onChange}) {
    return ( 
        <TextField
            className="searchfield"
            placeholder={placeholder}
            size="small"
            value={value}
            onChange={onChange}
            variant="outlined"
            InputProps={{
            startAdornment: (
                <InputAdornment position="start">
                <SearchIcon sx={{ color: "#1ccfcf" }} />
                </InputAdornment>
            ),
            }}
        />
    );
}
