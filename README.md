# READ ME
This project will be a "Smart Image Compressor" that allows users to input images and have a slider to chose how much they want to compress the image. Compression should be very fast and the user should see "specs" related to compression.

------------------------------------------------------
## Todo: 
1. Build DFA for all defined states in the program. 
2. Fix SiteFly navbar size






                       
    --(s2: Multiple Images)--|
    |     ^          ^      | Swap OR download
    |     |          |      |
    |     |          --------     
    |     |   
    |> (s0: No Image) -> (s1: 1 Image) --|
        ^                               | download
        |-------------------------------

------------------------------------------------------
## Frontend:
1. Add label of each image under the displayed img
2. Use sitefly colors (theme) 
3. link to sitefly


## Specs are: 
  1. % difference (of decrease)
  2. Original File size
  3. New file size

## Goals:
  1. Image compression
  2. Very fast ****