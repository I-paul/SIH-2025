import xarray as xr
import pandas as pd
import os

def netcdf_to_csv_same_folder(nc_file):
    """
    Convert a NetCDF file to CSV and save it in the same folder.
    
    Parameters:
        nc_file (str): Full path to the NetCDF file.
    
    Returns:
        df (DataFrame): Flattened data as pandas DataFrame.
        csv_path (str): Path to the saved CSV file.
    """
    # Open the NetCDF dataset
    ds = xr.open_dataset(nc_file, engine='netcdf4')
    
    # Flatten to DataFrame
    df = ds.to_dataframe().reset_index()
    
    # Build CSV path in the same folder
    folder = os.path.dirname(nc_file)
    base_name = os.path.splitext(os.path.basename(nc_file))[0]
    csv_path = os.path.join(folder, base_name + ".csv")
    
    # Save CSV
    df.to_csv(csv_path, index=False)
    print(f"CSV saved at: {csv_path}")
    
    ds.close()
    return df, csv_path

# Example usage
nc_file = "/Users/rishonanton/Desktop/SIH_Makethon/SIH-2025/data-processing/CO_DMQCGL01_20240101_PR_PF.nc"
df, csv_path = netcdf_to_csv_same_folder(nc_file)