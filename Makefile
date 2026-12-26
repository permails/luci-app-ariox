#
# Copyright (C) 2026 permails <logo@permails.com>
#
# This is free software, licensed under the MIT License.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=LuCI Support for Ariox
LUCI_DEPENDS:=+luci-base +aria2 +curl
LUCI_PKGARCH:=all

PKG_NAME:=luci-app-ariox
PKG_VERSION:=1.26.12
PKG_RELEASE:=1

PKG_MAINTAINER:=permails <logo@permails.com>
PKG_LICENSE:=MIT

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
