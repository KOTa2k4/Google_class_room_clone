import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    TextField,
} from "@mui/material";
import React, { useState } from "react";

function JoinClass() {
    //const [open, setOpen] = useRecoilState(joinDialogAtom);
    const [classId, setClassId] = useState("");


    return (
        <div className="joinClass">
            <Dialog
                //open={open}

                aria-labelledby="form-dialog-title"
            >
                <DialogTitle id="form-dialog-title">Join class</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Enter ID of the class to join the classroom
                    </DialogContentText>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Class ID"
                        type="text"
                        fullWidth
                        value={classId}
                        onChange={(e) => setClassId(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button color="primary">
                        Cancel
                    </Button>
                    <Button color="primary">
                        Join
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default JoinClass;
