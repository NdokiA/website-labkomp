#!/bin/bash
# Live preview through JupyterHub. Open:  <your-hub-address>/user/$USER/proxy/absolute/4000/
source /opt/miniconda3/etc/profile.d/conda.sh
conda activate jekyll
cd "$(dirname "$0")"
exec bundle exec jekyll serve --trace --port 4000 --host 127.0.0.1 \
  --baseurl "${JUPYTERHUB_SERVICE_PREFIX:-/user/$USER/}proxy/absolute/4000"
