import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";

function CreateClass() {
    //const [open, setOpen] = ;
    const [className, setClassName] = useState("");


    return (
        <Dialog
            //open={open}

            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">Create class</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Enter the name of class and we will create a classroom for you!
                </DialogContentText>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Class Name"
                    type="text"
                    fullWidth
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <Button color="primary">
                    Cancel
                </Button>
                <Button color="primary">
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default CreateClass;
