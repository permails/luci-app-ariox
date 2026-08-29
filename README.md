# luci-app-ariox

A modern, high-performance Aria2 download management interface plugin designed for OpenWrt.

---

## Features

- **Modern Web UI**: Responsive, elegant download management interface with full task and file controls.
- **Native OpenWrt Integration**: Built with client-side JavaScript rendering (LuCI JS) standards.
- **Zero-Touch Auto-Mount**: Automatically detects and mounts EMMC, NVMe, SATA HDD, and USB storage partitions (>= 4GB) on first boot.
- **High-Efficiency Logs**: Dedicated, non-blocking 0.01s engine audit logs with `[ARIOX-WEB]` tags.
- **Multilingual Support (i18n)**: Fully compatible with standard OpenWrt PO/POT translation catalogs.

---

## Installation & Build

```bash
# Clone this repository into OpenWrt package directory
git clone https://github.com/permails/luci-app-ariox.git package/luci-app-ariox

# Update feeds and install dependencies
./scripts/feeds update -a
./scripts/feeds install -a

# Select luci-app-ariox in menuconfig
make menuconfig
# LuCI -> Applications -> luci-app-ariox

# Compile package
make package/luci-app-ariox/compile V=s
```

---

## Dependencies

- `luci-base`
- `aria2`

---

## License

Licensed under the [MIT License](LICENSE).
