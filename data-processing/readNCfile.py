import xarray as xr
import matplotlib.pyplot as plt

path = "D:\SIH-2025\data-processing\CO_DMQCGL01_20240101_PR_PF.nc"  # or .nc
with open(path, "rb") as f:
    sig = f.read(8)
print(sig)

ds = xr.open_dataset(path)        # force engine if needed: engine="netcdf4"
print(ds)                         # overview
print(ds.data_vars)               # list variables
print(ds.coords)

# Pick a variable (replace 'temperature' with an actual name)
var_name = list(ds.data_vars)[0]
da = ds[var_name]
print(da.shape, da.dims, da.attrs)

# Basic stats
print(da.min().item(), da.max().item(), float(da.mean()))

# Select first time slice if time exists
if "time" in da.dims:
    slice_da = da.isel(time=0)
else:
    slice_da = da

# Quick plot (works if <=2 dims after selection)
slice_da.plot()
plt.show()