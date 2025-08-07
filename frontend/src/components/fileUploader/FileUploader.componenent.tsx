import { Button, Stack, Typography } from "@mui/material";
import { sxButton, sxStack, VisuallyHiddenInput } from "./FileUploader.styles";
import { forwardRef, useCallback } from "react";

interface Props {
  types: string[];
  multiple?: boolean;

  handleOnChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FileUploader = forwardRef<HTMLInputElement, Props>(
  ({ types, handleOnChange, multiple = false }, ref) => {
    const typesString = types.join(",");

    const handleDragOver = useCallback(
      (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        event.stopPropagation();
      },
      []
    );

    const handleDrop = useCallback(
      (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        event.stopPropagation();

        const files = event.dataTransfer.files;
        if (files.length > 0 && handleOnChange) {
          const syntheticEvent = {
            target: {
              files: files,
            },
          } as React.ChangeEvent<HTMLInputElement>;

          handleOnChange(syntheticEvent);
        }
      },
      [handleOnChange]
    );

    return (
      <Button
        sx={sxButton}
        fullWidth
        disableRipple
        component="label"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <Stack sx={sxStack}>
          <VisuallyHiddenInput
            accept={typesString}
            aria-label="fileInput"
            type="file"
            multiple={multiple}
            onInput={handleOnChange}
            ref={ref}
          />
          <img src="/download.png" alt="download icon" />

          <Stack direction="row">
            <Typography variant="body2" component="div" color="primary.main">
              Click to select
              <Typography
                variant="body2"
                display="inline"
                color="secondary.main"
                ml={0.5}
              >
                or drag and drop
              </Typography>
            </Typography>
          </Stack>
          <Typography variant="body2" color="secondary.main">
            Supported Format: {typesString} and Max 15MB
          </Typography>
        </Stack>
      </Button>
    );
  }
);
