#
# Copyright (C) 2026 permails <logo@permails.com>
#
# This is free software, licensed under the MIT License.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=LuCI Support for Ariox
LUCI_DEPENDS:=+luci-base +aria2

PKG_MAINTAINER:=permails <logo@permails.com>
PKG_LICENSE:=MIT

# Compatibility for standalone package directory or feeds directory
ifneq ($(wildcard $(TOPDIR)/feeds/luci/luci.mk),)
  include $(TOPDIR)/feeds/luci/luci.mk
else
  include ../../luci.mk
endif

# call BuildPackage - OpenWrt buildroot signature
