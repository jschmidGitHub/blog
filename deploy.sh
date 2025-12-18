#!/bin/bash
ng build --base-href /blog/ && \
sudo rm -rf /var/www/blog/* && \
sudo cp -r dist/blog/browser/* /var/www/blog/ && \
sudo chown -R www-data:www-data /var/www/blog && \
sudo systemctl reload nginx && \
echo "blog deployed successfully!"
